import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { NextFunction, Request, Response } from 'express';
import {
  DEVELOPER_INFO,
  DeveloperProfile,
  PROJECTS,
  ProjectItem,
} from './src/data/portfolioData.ts';

interface AdminAuthRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

interface PortfolioStoreData {
  adminAuth: AdminAuthRecord | null;
  profile: DeveloperProfile;
  projects: ProjectItem[];
}

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'portfolio-store.json');
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

// In-memory signing secret fallback (never written to .env.example or disk)
const SESSION_SIGNING_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const ALLOWED_CATEGORIES: ProjectItem['category'][] = [
  "Do'kon va Katalog",
  'Media va Kreativ',
  'Tabiat va Sayohat',
  'Xizmat va Interaktiv',
];

function ensureStoreFile(): PortfolioStoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: PortfolioStoreData = {
      adminAuth: null,
      profile: DEVELOPER_INFO,
      projects: PROJECTS,
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }

  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<PortfolioStoreData>;
    return {
      adminAuth: parsed.adminAuth ?? null,
      profile: parsed.profile ?? DEVELOPER_INFO,
      projects: Array.isArray(parsed.projects) && parsed.projects.length > 0 ? parsed.projects : PROJECTS,
    };
  } catch {
    const fallback: PortfolioStoreData = {
      adminAuth: null,
      profile: DEVELOPER_INFO,
      projects: PROJECTS,
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(fallback, null, 2), 'utf8');
    return fallback;
  }
}

let store: PortfolioStoreData = ensureStoreFile();

function saveStore(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
}

function getEnvAdminPassword(): string | null {
  const val = process.env.ADMIN_PASSWORD?.trim();
  return val && val.length > 0 ? val : null;
}

function hashPasswordScrypt(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifySecretEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function verifyPassword(candidate: string): boolean {
  const envPass = getEnvAdminPassword();
  if (envPass) {
    return verifySecretEqual(candidate, envPass);
  }
  if (!store.adminAuth) {
    return false;
  }
  const derived = crypto.scryptSync(candidate, store.adminAuth.salt, 64);
  const storedBuf = Buffer.from(store.adminAuth.hash, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function issueBearerToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + SESSION_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');

  const sig = crypto
    .createHmac('sha256', SESSION_SIGNING_SECRET)
    .update(payload)
    .digest('base64url');

  return `${payload}.${sig}`;
}

function verifyBearerToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SIGNING_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    if (parsed.role !== 'admin' || typeof parsed.exp !== 'number') return false;
    return parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: "Admin avtorizatsiyasi talab qilinadi." });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  if (!verifyBearerToken(token)) {
    res.status(401).json({ error: "Sessiya muddati tugagan yoki noto'g'ri token." });
    return;
  }
  next();
}

function validateHttpUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function validateImageUrl(rawImageUrl: string): string | null {
  const trimmed = rawImageUrl.trim();
  if (trimmed.startsWith('/src/assets/images/') && !trimmed.includes('..')) {
    return trimmed;
  }
  if (/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    if (trimmed.length <= 2_500_000) {
      return trimmed;
    }
    return null;
  }
  return validateHttpUrl(trimmed);
}

function renumberProjects(projects: ProjectItem[]): ProjectItem[] {
  return projects.map((proj, index) => ({
    ...proj,
    number: String(index + 1).padStart(2, '0'),
  }));
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '3mb' }));

  // Public portfolio data
  app.get('/api/portfolio', (_req: Request, res: Response) => {
    res.json({
      projects: store.projects,
      profile: store.profile,
    });
  });

  // Admin auth status
  app.get('/api/admin/status', (req: Request, res: Response) => {
    const envConfigured = getEnvAdminPassword() !== null;
    const needsSetup = !envConfigured && store.adminAuth === null;
    const authHeader = req.headers.authorization;
    const authenticated =
      typeof authHeader === 'string' &&
      authHeader.startsWith('Bearer ') &&
      verifyBearerToken(authHeader.slice('Bearer '.length).trim());

    res.json({
      needsSetup,
      envConfigured,
      authenticated,
    });
  });

  // One-time first-run admin password setup (locks once claimed or if env var is set)
  app.post('/api/admin/setup', (req: Request, res: Response) => {
    const envConfigured = getEnvAdminPassword() !== null;
    if (envConfigured || store.adminAuth !== null) {
      res.status(409).json({ error: "Admin paroli allaqachon o'rnatilgan." });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (password.length < 6 || password.length > 128) {
      res.status(400).json({ error: "Parol kamida 6 ta belgidan iborat bo'lishi kerak." });
      return;
    }

    const { salt, hash } = hashPasswordScrypt(password);
    store.adminAuth = {
      salt,
      hash,
      createdAt: new Date().toISOString(),
    };
    saveStore();

    const token = issueBearerToken();
    res.status(201).json({ token });
  });

  // Admin login
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const envConfigured = getEnvAdminPassword() !== null;
    if (!envConfigured && store.adminAuth === null) {
      res.status(400).json({ error: "Avval admin parolini yarating." });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (!password || !verifyPassword(password)) {
      res.status(401).json({ error: "Parol noto'g'ri. Qaytadan urinib ko'ring." });
      return;
    }

    const token = issueBearerToken();
    res.json({ token });
  });

  // Change admin password (authenticated)
  app.post('/api/admin/change-password', requireAdmin, (req: Request, res: Response) => {
    if (getEnvAdminPassword() !== null) {
      res.status(400).json({
        error: "Parol muhit o'zgaruvchisi (ADMIN_PASSWORD) orqali boshqarilmoqda.",
      });
      return;
    }

    const currentPassword =
      typeof req.body?.currentPassword === 'string' ? req.body.currentPassword.trim() : '';
    const newPassword =
      typeof req.body?.newPassword === 'string' ? req.body.newPassword.trim() : '';

    if (!verifyPassword(currentPassword)) {
      res.status(401).json({ error: "Joriy parol noto'g'ri." });
      return;
    }
    if (newPassword.length < 6 || newPassword.length > 128) {
      res.status(400).json({ error: "Yangi parol kamida 6 ta belgidan iborat bo'lishi kerak." });
      return;
    }

    const { salt, hash } = hashPasswordScrypt(newPassword);
    store.adminAuth = {
      salt,
      hash,
      createdAt: new Date().toISOString(),
    };
    saveStore();
    res.json({ ok: true });
  });

  // Add new project (Admin only)
  app.post('/api/admin/projects', requireAdmin, (req: Request, res: Response) => {
    const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
    const rawUrl = typeof req.body?.url === 'string' ? req.body.url : '';
    const description =
      typeof req.body?.description === 'string' ? req.body.description.trim() : '';
    const category = req.body?.category as ProjectItem['category'];
    const rawImage =
      typeof req.body?.imageUrl === 'string' && req.body.imageUrl.trim()
        ? req.body.imageUrl
        : '/src/assets/images/arcade_creative_project_1796737848026.jpg';
    const rawTechs = Array.isArray(req.body?.technologies) ? req.body.technologies : [];

    if (title.length < 2 || title.length > 80) {
      res.status(400).json({ error: "Loyiha nomi 2-80 belgi oralig'ida bo'lishi kerak." });
      return;
    }
    const safeUrl = validateHttpUrl(rawUrl);
    if (!safeUrl) {
      res.status(400).json({ error: "Sayt havolasi http:// yoki https:// bilan boshlanishi shart." });
      return;
    }
    if (!ALLOWED_CATEGORIES.includes(category)) {
      res.status(400).json({ error: "Noto'g'ri loyiha toifasi tanlandi." });
      return;
    }
    if (description.length < 8 || description.length > 400) {
      res.status(400).json({ error: "Tavsif kamida 8 ta belgidan iborat bo'lishi kerak." });
      return;
    }
    const safeImage = validateImageUrl(rawImage);
    if (!safeImage) {
      res.status(400).json({ error: "Rasm havolasi yoki fayl formati yaroqsiz." });
      return;
    }

    const technologies = rawTechs
      .filter((t: unknown): t is string => typeof t === 'string' && t.trim().length > 0)
      .map((t: string) => t.trim().slice(0, 24))
      .slice(0, 6);

    const nextId =
      store.projects.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1;

    const newProject: ProjectItem = {
      id: nextId,
      number: String(store.projects.length + 1).padStart(2, '0'),
      title,
      url: safeUrl,
      category,
      description,
      technologies: technologies.length > 0 ? technologies : ['HTML5', 'CSS3', 'JavaScript'],
      previewVariant: 'creative',
      imageUrl: safeImage,
    };

    store.projects = renumberProjects([...store.projects, newProject]);
    saveStore();

    res.status(201).json({ projects: store.projects, project: newProject });
  });

  // Update existing project (Admin only)
  app.put('/api/admin/projects/:id', requireAdmin, (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const index = store.projects.findIndex((p) => p.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Loyiha topilmadi.' });
      return;
    }

    const existing = store.projects[index];
    const title = typeof req.body?.title === 'string' ? req.body.title.trim() : existing.title;
    const rawUrl = typeof req.body?.url === 'string' ? req.body.url : existing.url;
    const description =
      typeof req.body?.description === 'string' ? req.body.description.trim() : existing.description;
    const category = (req.body?.category as ProjectItem['category']) ?? existing.category;
    const rawImage =
      typeof req.body?.imageUrl === 'string' && req.body.imageUrl.trim()
        ? req.body.imageUrl
        : existing.imageUrl;
    const rawTechs = Array.isArray(req.body?.technologies)
      ? req.body.technologies
      : existing.technologies;

    if (title.length < 2 || title.length > 80) {
      res.status(400).json({ error: "Loyiha nomi 2-80 belgi oralig'ida bo'lishi kerak." });
      return;
    }
    const safeUrl = validateHttpUrl(rawUrl);
    if (!safeUrl) {
      res.status(400).json({ error: "Sayt havolasi http:// yoki https:// bilan boshlanishi shart." });
      return;
    }
    if (!ALLOWED_CATEGORIES.includes(category)) {
      res.status(400).json({ error: "Noto'g'ri loyiha toifasi." });
      return;
    }
    const safeImage = validateImageUrl(rawImage);
    if (!safeImage) {
      res.status(400).json({ error: "Rasm havolasi yaroqsiz." });
      return;
    }

    const technologies = rawTechs
      .filter((t: unknown): t is string => typeof t === 'string' && t.trim().length > 0)
      .map((t: string) => t.trim().slice(0, 24))
      .slice(0, 6);

    const updated: ProjectItem = {
      ...existing,
      title,
      url: safeUrl,
      category,
      description,
      imageUrl: safeImage,
      technologies: technologies.length > 0 ? technologies : existing.technologies,
    };

    const nextList = [...store.projects];
    nextList[index] = updated;
    store.projects = renumberProjects(nextList);
    saveStore();

    res.json({ projects: store.projects, project: updated });
  });

  // Delete project (Admin only)
  app.delete('/api/admin/projects/:id', requireAdmin, (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const exists = store.projects.some((p) => p.id === id);
    if (!exists) {
      res.status(404).json({ error: 'Loyiha topilmadi.' });
      return;
    }
    store.projects = renumberProjects(store.projects.filter((p) => p.id !== id));
    saveStore();
    res.json({ projects: store.projects });
  });

  // Update developer profile & site tagline (Admin only)
  app.put('/api/admin/profile', requireAdmin, (req: Request, res: Response) => {
    const greeting =
      typeof req.body?.greeting === 'string' ? req.body.greeting.trim() : store.profile.greeting;
    const profession =
      typeof req.body?.profession === 'string'
        ? req.body.profession.trim()
        : store.profile.profession;
    const bio = typeof req.body?.bio === 'string' ? req.body.bio.trim() : store.profile.bio;
    const finalTagline =
      typeof req.body?.finalTagline === 'string'
        ? req.body.finalTagline.trim()
        : store.profile.finalTagline;
    const interests = Array.isArray(req.body?.interests)
      ? req.body.interests
          .filter((i: unknown): i is string => typeof i === 'string' && i.trim().length > 0)
          .map((i: string) => i.trim().slice(0, 64))
          .slice(0, 8)
      : store.profile.interests;

    if (greeting.length < 2 || bio.length < 10) {
      res.status(400).json({ error: "Sarlavha va matn to'liq kiritilishi kerak." });
      return;
    }

    store.profile = {
      ...store.profile,
      greeting,
      profession,
      bio,
      finalTagline,
      interests: interests.length > 0 ? interests : store.profile.interests,
    };
    saveStore();

    res.json({ profile: store.profile });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`THE INFINITE DOOR server listening on http://localhost:${PORT}`);
  });
}

void startServer();
