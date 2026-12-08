import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Edit3,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  Shield,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  DeveloperProfile,
  ProjectItem,
  STUDIO_IMAGE_PRESETS,
} from '../data/portfolioData';

interface AdminPanelProps {
  isOpen: boolean;
  token: string | null;
  projects: ProjectItem[];
  profile: DeveloperProfile;
  onClose: () => void;
  onTokenChange: (token: string | null) => void;
  onProjectsUpdated: (projects: ProjectItem[]) => void;
  onProfileUpdated: (profile: DeveloperProfile) => void;
}

type AdminTab = 'projects' | 'profile' | 'security';

const CATEGORIES: ProjectItem['category'][] = [
  "Do'kon va Katalog",
  'Media va Kreativ',
  'Tabiat va Sayohat',
  'Xizmat va Interaktiv',
];

export default function AdminPanel({
  isOpen,
  token,
  projects,
  profile,
  onClose,
  onTokenChange,
  onProjectsUpdated,
  onProfileUpdated,
}: AdminPanelProps) {
  const [statusLoading, setStatusLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [envConfigured, setEnvConfigured] = useState(false);

  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Project Form State (Add / Edit)
  const [editingId, setEditingId] = useState<number | null>(null);
  const [projTitle, setProjTitle] = useState('');
  const [projUrl, setProjUrl] = useState('');
  const [projCategory, setProjCategory] = useState<ProjectItem['category']>('Media va Kreativ');
  const [projTechs, setProjTechs] = useState('HTML5, CSS3, JavaScript');
  const [projDesc, setProjDesc] = useState('');
  const [projImage, setProjImage] = useState(STUDIO_IMAGE_PRESETS[0].url);
  const [projBusy, setProjBusy] = useState(false);

  // Profile Form State
  const [profGreeting, setProfGreeting] = useState(profile.greeting);
  const [profRole, setProfRole] = useState(profile.profession);
  const [profBio, setProfBio] = useState(profile.bio);
  const [profInterests, setProfInterests] = useState(profile.interests.join('\n'));
  const [profTagline, setProfTagline] = useState(profile.finalTagline);
  const [profBusy, setProfBusy] = useState(false);

  // Change Password State
  const [currPass, setCurrPass] = useState('');
  const [nextPass, setNextPass] = useState('');
  const [passBusy, setPassBusy] = useState(false);

  useEffect(() => {
    setProfGreeting(profile.greeting);
    setProfRole(profile.profession);
    setProfBio(profile.bio);
    setProfInterests(profile.interests.join('\n'));
    setProfTagline(profile.finalTagline);
  }, [profile]);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setStatusLoading(true);
    setAuthError(null);
    setFeedback(null);
    setErrorMsg(null);

    fetch('/api/admin/status', {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    })
      .then((res) => res.json())
      .then((data: { needsSetup?: boolean; envConfigured?: boolean; authenticated?: boolean }) => {
        if (!active) return;
        setNeedsSetup(Boolean(data.needsSetup));
        setEnvConfigured(Boolean(data.envConfigured));
        if (token && data.authenticated === false) {
          onTokenChange(null);
        }
      })
      .catch(() => {
        if (active) setAuthError('Server bilan aloqa o‘rnatib bo‘lmadi.');
      })
      .finally(() => {
        if (active) setStatusLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen, token, onTokenChange]);

  if (!isOpen) return null;

  const resetProjectForm = () => {
    setEditingId(null);
    setProjTitle('');
    setProjUrl('');
    setProjCategory('Media va Kreativ');
    setProjTechs('HTML5, CSS3, JavaScript');
    setProjDesc('');
    setProjImage(STUDIO_IMAGE_PRESETS[0].url);
  };

  const handleSetupSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passwordInput.trim().length < 6) {
      setAuthError('Parol kamida 6 ta belgidan iborat bo‘lishi kerak.');
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError('Parollar bir-biriga mos kelmadi.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Parol o‘rnatishda xatolik yuz berdi.');
        return;
      }
      setNeedsSetup(false);
      setPasswordInput('');
      setConfirmPasswordInput('');
      onTokenChange(data.token);
    } catch {
      setAuthError('Tarmoq xatoligi yuz berdi.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!passwordInput.trim()) {
      setAuthError('Iltimos, admin parolini kiriting.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Parol noto‘g‘ri.');
        return;
      }
      setPasswordInput('');
      onTokenChange(data.token);
    } catch {
      setAuthError('Tarmoq xatoligi yuz berdi.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleImageFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setErrorMsg('Faqat PNG, JPG yoki WEBP formatdagi rasmlar qo‘llab-quvvatlanadi.');
      return;
    }
    if (file.size > 1_500_000) {
      setErrorMsg('Rasm hajmi 1.5 MB dan oshmasligi kerak.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProjImage(reader.result);
        setErrorMsg(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setErrorMsg(null);
    setFeedback(null);
    setProjBusy(true);

    const payload = {
      title: projTitle.trim(),
      url: projUrl.trim(),
      category: projCategory,
      description: projDesc.trim(),
      imageUrl: projImage.trim(),
      technologies: projTechs
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      const endpoint =
        editingId !== null ? `/api/admin/projects/${editingId}` : '/api/admin/projects';
      const method = editingId !== null ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { projects?: ProjectItem[]; error?: string };
      if (!res.ok || !data.projects) {
        if (res.status === 401) onTokenChange(null);
        setErrorMsg(data.error || 'Saqlashda xatolik yuz berdi.');
        return;
      }

      onProjectsUpdated(data.projects);
      setFeedback(
        editingId !== null ? 'Loyiha muvaffaqiyatli yangilandi.' : 'Yangi sayt galereyaga qo‘shildi.'
      );
      resetProjectForm();
    } catch {
      setErrorMsg('Serverga ulanishda xatolik yuz berdi.');
    } finally {
      setProjBusy(false);
    }
  };

  const handleStartEditProject = (proj: ProjectItem) => {
    setEditingId(proj.id);
    setProjTitle(proj.title);
    setProjUrl(proj.url);
    setProjCategory(proj.category);
    setProjTechs(proj.technologies.join(', '));
    setProjDesc(proj.description);
    setProjImage(proj.imageUrl);
    setFeedback(null);
    setErrorMsg(null);
  };

  const handleDeleteProject = async (id: number) => {
    if (!token) return;
    setErrorMsg(null);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json()) as { projects?: ProjectItem[]; error?: string };
      if (!res.ok || !data.projects) {
        if (res.status === 401) onTokenChange(null);
        setErrorMsg(data.error || 'O‘chirishda xatolik yuz berdi.');
        return;
      }
      if (editingId === id) resetProjectForm();
      onProjectsUpdated(data.projects);
      setFeedback('Loyiha ro‘yxatdan o‘chirildi.');
    } catch {
      setErrorMsg('Tarmoq xatoligi yuz berdi.');
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setErrorMsg(null);
    setFeedback(null);
    setProfBusy(true);
    try {
      const res = await fetch('/api/admin/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          greeting: profGreeting,
          profession: profRole,
          bio: profBio,
          finalTagline: profTagline,
          interests: profInterests
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      const data = (await res.json()) as { profile?: DeveloperProfile; error?: string };
      if (!res.ok || !data.profile) {
        if (res.status === 401) onTokenChange(null);
        setErrorMsg(data.error || 'Profilni saqlashda xatolik yuz berdi.');
        return;
      }
      onProfileUpdated(data.profile);
      setFeedback('Profil va sayt matnlari muvaffaqiyatli yangilandi.');
    } catch {
      setErrorMsg('Tarmoq xatoligi yuz berdi.');
    } finally {
      setProfBusy(false);
    }
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setErrorMsg(null);
    setFeedback(null);
    setPassBusy(true);
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword: currPass, newPassword: nextPass }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || 'Parolni almashtirib bo‘lmadi.');
        return;
      }
      setCurrPass('');
      setNextPass('');
      setFeedback('Admin paroli muvaffaqiyatli yangilandi.');
    } catch {
      setErrorMsg('Tarmoq xatoligi yuz berdi.');
    } finally {
      setPassBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Admin boshqaruv paneli"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#C9A76A]/40 bg-[#0B0D14] shadow-2xl"
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#11131A] px-6 py-4">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-[#C9A76A]" />
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F5F5F5]">
                Admin Boshqaruv Markazi
              </h2>
              <p className="text-xs text-[#999DA8]">
                Saytlar qo‘shish, tahrirlash va ma’lumotlarni boshqarish
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {token && (
              <button
                type="button"
                onClick={() => {
                  onTokenChange(null);
                  setFeedback(null);
                  setErrorMsg(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#08090D] px-3 py-1.5 text-xs font-medium text-[#999DA8] transition-colors hover:border-[#C9A76A]/50 hover:text-[#F5F5F5]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Chiqish</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Admin panelni yopish"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#08090D] text-[#F5F5F5] transition-colors hover:border-[#C9A76A] hover:text-[#C9A76A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {statusLoading ? (
            <div className="py-16 text-center text-sm text-[#999DA8]">Tekshirilmoqda...</div>
          ) : !token ? (
            <div className="mx-auto max-w-md py-6">
              {needsSetup ? (
                <form onSubmit={handleSetupSubmit} className="space-y-4">
                  <div className="flex items-center gap-2.5 text-[#C9A76A]">
                    <KeyRound className="h-5 w-5" />
                    <h3 className="font-display text-xl font-semibold text-[#F5F5F5]">
                      Birinchi marta admin parolini yarating
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-[#999DA8]">
                    Ushbu parol serverda xavfsiz shifrlangan holda saqlanadi va keyingi kirishlarda saytni boshqarish uchun talab qilinadi.
                  </p>

                  <div>
                    <label className="block text-xs font-medium text-[#F5F5F5]">
                      Yangi admin paroli
                    </label>
                    <input
                      type="password"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Kamida 6 ta belgi"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#11131A] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#F5F5F5]">
                      Parolni tasdiqlang
                    </label>
                    <input
                      type="password"
                      value={confirmPasswordInput}
                      onChange={(e) => setConfirmPasswordInput(e.target.value)}
                      placeholder="Parolni qayta kiriting"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#11131A] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                    />
                  </div>

                  {authError && <p className="text-xs text-[#E57373]">{authError}</p>}

                  <button
                    type="submit"
                    disabled={authSubmitting}
                    className="w-full rounded-xl bg-[#C9A76A] px-5 py-3 text-sm font-semibold text-[#08090D] transition-colors hover:bg-[#d8b87d] disabled:opacity-60"
                  >
                    {authSubmitting ? 'Saqlanmoqda...' : 'Parolni o‘rnatish va kirish'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div className="flex items-center gap-2.5 text-[#C9A76A]">
                    <Lock className="h-5 w-5" />
                    <h3 className="font-display text-xl font-semibold text-[#F5F5F5]">
                      Admin sifatida kirish
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-[#999DA8]">
                    Yangi loyiha qo‘shish, mavjud saytlarni tahrirlash yoki profil matnlarini yangilash uchun maxsus parolni kiriting.
                  </p>

                  <div>
                    <label className="block text-xs font-medium text-[#F5F5F5]">
                      Admin paroli
                    </label>
                    <input
                      type="password"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Parolni kiriting"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#11131A] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                    />
                  </div>

                  {authError && <p className="text-xs text-[#E57373]">{authError}</p>}

                  <button
                    type="submit"
                    disabled={authSubmitting}
                    className="w-full rounded-xl bg-[#C9A76A] px-5 py-3 text-sm font-semibold text-[#08090D] transition-colors hover:bg-[#d8b87d] disabled:opacity-60"
                  >
                    {authSubmitting ? 'Tekshirilmoqda...' : 'Panelga kirish'}
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div>
              {/* Tabs */}
              <div className="mb-6 flex flex-wrap gap-2 border-b border-white/10 pb-4">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('projects');
                    setFeedback(null);
                    setErrorMsg(null);
                  }}
                  className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                    activeTab === 'projects'
                      ? 'bg-[#C9A76A] text-[#08090D]'
                      : 'border border-white/10 bg-[#11131A] text-[#999DA8] hover:text-[#F5F5F5]'
                  }`}
                >
                  Loyihalar ({projects.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('profile');
                    setFeedback(null);
                    setErrorMsg(null);
                  }}
                  className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                    activeTab === 'profile'
                      ? 'bg-[#C9A76A] text-[#08090D]'
                      : 'border border-white/10 bg-[#11131A] text-[#999DA8] hover:text-[#F5F5F5]'
                  }`}
                >
                  Profil va matnlar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('security');
                    setFeedback(null);
                    setErrorMsg(null);
                  }}
                  className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                    activeTab === 'security'
                      ? 'bg-[#C9A76A] text-[#08090D]'
                      : 'border border-white/10 bg-[#11131A] text-[#999DA8] hover:text-[#F5F5F5]'
                  }`}
                >
                  Xavfsizlik va parol
                </button>
              </div>

              {feedback && (
                <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#C9A76A]/45 bg-[#C9A76A]/10 px-4 py-3 text-xs text-[#F5F5F5]">
                  <Check className="h-4 w-4 text-[#C9A76A]" />
                  <span>{feedback}</span>
                </div>
              )}
              {errorMsg && (
                <div className="mb-5 rounded-xl border border-[#E57373]/40 bg-[#E57373]/10 px-4 py-3 text-xs text-[#E57373]">
                  {errorMsg}
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Left: Add / Edit Form */}
                  <form
                    onSubmit={handleSaveProject}
                    className="space-y-4 rounded-2xl border border-white/10 bg-[#11131A] p-5 lg:col-span-6"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-semibold text-[#F5F5F5]">
                        {editingId !== null ? 'Loyihani tahrirlash' : 'Yangi sayt qo‘shish'}
                      </h3>
                      {editingId !== null && (
                        <button
                          type="button"
                          onClick={resetProjectForm}
                          className="text-xs text-[#999DA8] hover:text-[#C9A76A]"
                        >
                          Bekor qilish
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs text-[#999DA8]">Sayt / Loyiha nomi</label>
                      <input
                        type="text"
                        required
                        value={projTitle}
                        onChange={(e) => setProjTitle(e.target.value)}
                        placeholder="Masalan: Portfolio v2"
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#08090D] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-[#999DA8]">Sayt manzili (URL)</label>
                      <input
                        type="url"
                        required
                        value={projUrl}
                        onChange={(e) => setProjUrl(e.target.value)}
                        placeholder="https://example.netlify.app"
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#08090D] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs text-[#999DA8]">Toifa</label>
                        <select
                          value={projCategory}
                          onChange={(e) =>
                            setProjCategory(e.target.value as ProjectItem['category'])
                          }
                          className="mt-1 w-full rounded-lg border border-white/15 bg-[#08090D] px-3 py-2.5 text-xs text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs text-[#999DA8]">Texnologiyalar</label>
                        <input
                          type="text"
                          value={projTechs}
                          onChange={(e) => setProjTechs(e.target.value)}
                          placeholder="HTML5, CSS3, React"
                          className="mt-1 w-full rounded-lg border border-white/15 bg-[#08090D] px-3 py-2.5 text-xs text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-[#999DA8]">Qisqacha tavsif</label>
                      <textarea
                        rows={3}
                        required
                        value={projDesc}
                        onChange={(e) => setProjDesc(e.target.value)}
                        placeholder="Loyiha haqida qisqacha ma'lumot..."
                        className="mt-1 w-full resize-none rounded-lg border border-white/15 bg-[#08090D] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-[#999DA8]">
                        Rasm tanlash (studiya rasmi, URL yoki yuklash)
                      </label>
                      <select
                        value={
                          STUDIO_IMAGE_PRESETS.some((p) => p.url === projImage) ? projImage : ''
                        }
                        onChange={(e) => {
                          if (e.target.value) setProjImage(e.target.value);
                        }}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#08090D] px-3 py-2 text-xs text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                      >
                        <option value="">Tayyor studiya rasmlaridan tanlash...</option>
                        {STUDIO_IMAGE_PRESETS.map((preset) => (
                          <option key={preset.url} value={preset.url}>
                            {preset.label}
                          </option>
                        ))}
                      </select>

                      <div className="mt-2 flex items-center gap-2">
                        <input
                          type="text"
                          value={projImage}
                          onChange={(e) => setProjImage(e.target.value)}
                          placeholder="Rasm URL manzili"
                          className="flex-1 rounded-lg border border-white/15 bg-[#08090D] px-3 py-2 text-xs text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                        />
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#08090D] px-3 py-2 text-xs font-medium text-[#C9A76A] hover:border-[#C9A76A]">
                          <Upload className="h-3.5 w-3.5" />
                          <span>Yuklash</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={handleImageFileUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={projBusy}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C9A76A] px-4 py-2.5 text-sm font-semibold text-[#08090D] transition-colors hover:bg-[#d8b87d] disabled:opacity-60"
                    >
                      <Plus className="h-4 w-4" />
                      <span>
                        {projBusy
                          ? 'Saqlanmoqda...'
                          : editingId !== null
                            ? 'O‘zgarishlarni saqlash'
                            : 'Saytni qo‘shish'}
                      </span>
                    </button>
                  </form>

                  {/* Right: Existing Projects List */}
                  <div className="space-y-2.5 lg:col-span-6">
                    <h3 className="font-display text-sm font-semibold text-[#F5F5F5]">
                      Mavjud loyihalar ro‘yxati
                    </h3>
                    <div className="max-h-[460px] space-y-2 overflow-y-auto pr-1">
                      {projects.map((proj) => (
                        <div
                          key={proj.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#11131A] p-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={proj.imageUrl}
                              alt={proj.title}
                              referrerPolicy="no-referrer"
                              className="h-11 w-14 shrink-0 rounded-md object-cover bg-[#08090D]"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 text-xs">
                                <span className="font-mono text-[#C9A76A] tabular-nums">
                                  {proj.number}
                                </span>
                                <span className="truncate font-medium text-[#F5F5F5]">
                                  {proj.title}
                                </span>
                              </div>
                              <p className="truncate text-[11px] text-[#999DA8]">{proj.url}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleStartEditProject(proj)}
                              aria-label={`${proj.title} loyihasini tahrirlash`}
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#08090D] text-[#999DA8] hover:border-[#C9A76A] hover:text-[#C9A76A]"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProject(proj.id)}
                              aria-label={`${proj.title} loyihasini o‘chirish`}
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#08090D] text-[#999DA8] hover:border-[#E57373] hover:text-[#E57373]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'profile' && (
                <form onSubmit={handleSaveProfile} className="mx-auto max-w-2xl space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs text-[#999DA8]">Salomlashuv sarlavhasi</label>
                      <input
                        type="text"
                        value={profGreeting}
                        onChange={(e) => setProfGreeting(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#11131A] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#999DA8]">Kasb / Yo‘nalish</label>
                      <input
                        type="text"
                        value={profRole}
                        onChange={(e) => setProfRole(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/15 bg-[#11131A] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#999DA8]">O‘zingiz haqingizda (Bio)</label>
                    <textarea
                      rows={3}
                      value={profBio}
                      onChange={(e) => setProfBio(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/15 bg-[#11131A] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#999DA8]">
                      Qiziqishlar (har bir qatorda bittadan)
                    </label>
                    <textarea
                      rows={4}
                      value={profInterests}
                      onChange={(e) => setProfInterests(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/15 bg-[#11131A] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#999DA8]">Yakuniy shior</label>
                    <input
                      type="text"
                      value={profTagline}
                      onChange={(e) => setProfTagline(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/15 bg-[#11131A] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={profBusy}
                    className="rounded-xl bg-[#C9A76A] px-6 py-3 text-sm font-semibold text-[#08090D] transition-colors hover:bg-[#d8b87d] disabled:opacity-60"
                  >
                    {profBusy ? 'Saqlanmoqda...' : 'Profil ma’lumotlarini saqlash'}
                  </button>
                </form>
              )}

              {activeTab === 'security' && (
                <div className="mx-auto max-w-md space-y-4">
                  {envConfigured ? (
                    <p className="rounded-xl border border-white/10 bg-[#11131A] p-4 text-xs leading-relaxed text-[#999DA8]">
                      Admin paroli hozirda muhit o‘zgaruvchisi (<code className="text-[#C9A76A]">ADMIN_PASSWORD</code>) orqali boshqarilmoqda. Uni Secrets sozlamalaridan o‘zgartirishingiz mumkin.
                    </p>
                  ) : (
                    <form onSubmit={handleChangePassword} className="space-y-4">
                      <div>
                        <label className="block text-xs text-[#999DA8]">Joriy parol</label>
                        <input
                          type="password"
                          required
                          value={currPass}
                          onChange={(e) => setCurrPass(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-white/15 bg-[#11131A] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#999DA8]">
                          Yangi parol (kamida 6 ta belgi)
                        </label>
                        <input
                          type="password"
                          required
                          value={nextPass}
                          onChange={(e) => setNextPass(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-white/15 bg-[#11131A] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#C9A76A] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={passBusy}
                        className="rounded-xl bg-[#C9A76A] px-5 py-2.5 text-sm font-semibold text-[#08090D] hover:bg-[#d8b87d] disabled:opacity-60"
                      >
                        {passBusy ? 'Yangilanmoqda...' : 'Parolni yangilash'}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
