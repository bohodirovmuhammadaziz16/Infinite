import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Grid2x2, Shield } from 'lucide-react';
import AdminPanel from './components/AdminPanel';
import CustomCursor from './components/CustomCursor';
import InfiniteHallHUD from './components/InfiniteHallHUD';
import InfiniteScene3D, { SceneMode } from './components/InfiniteScene3D';
import IntroScreen from './components/IntroScreen';
import Navigation from './components/Navigation';
import SoundControlButton from './components/SoundControlButton';
import AboutSection from './components/sections/AboutSection';
import ContactSection from './components/sections/ContactSection';
import GoalsSection from './components/sections/GoalsSection';
import JourneySection from './components/sections/JourneySection';
import ProjectsSection from './components/sections/ProjectsSection';
import SkillsSection from './components/sections/SkillsSection';
import {
  DEVELOPER_INFO,
  DeveloperProfile,
  DOORS,
  DoorId,
  PROJECTS,
  ProjectItem,
} from './data/portfolioData';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [sceneMode, setSceneMode] = useState<SceneMode>('intro');
  const [activeDoorId, setActiveDoorId] = useState<DoorId | null>(null);
  const [hoveredDoorId, setHoveredDoorId] = useState<DoorId | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Live portfolio state synced with Express backend
  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);
  const [profile, setProfile] = useState<DeveloperProfile>(DEVELOPER_INFO);

  // Admin modal & in-memory Bearer token (never persisted to localStorage)
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const portalFlashRef = useRef<HTMLDivElement | null>(null);
  const roomScrollRef = useRef<HTMLDivElement | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  const clearPendingTimer = () => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  };

  useEffect(() => {
    let active = true;
    fetch('/api/portfolio')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { projects?: ProjectItem[]; profile?: DeveloperProfile } | null) => {
        if (!active || !data) return;
        if (Array.isArray(data.projects) && data.projects.length > 0) {
          setProjects(data.projects);
        }
        if (data.profile) {
          setProfile(data.profile);
        }
      })
      .catch(() => {
        // Fallback silently to bundled defaults
      });

    return () => {
      active = false;
      clearPendingTimer();
      soundEngine.dispose();
    };
  }, []);

  const triggerWarmFlash = useCallback(() => {
    if (!portalFlashRef.current) return;
    gsap.killTweensOf(portalFlashRef.current);
    gsap.fromTo(
      portalFlashRef.current,
      { opacity: 0 },
      {
        opacity: 0.36,
        duration: 0.42,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: 1,
      }
    );
  }, []);

  const handleToggleSound = useCallback(() => {
    const next = soundEngine.toggle();
    setSoundEnabled(next);
  }, []);

  const handleEnterHall = useCallback(() => {
    clearPendingTimer();
    soundEngine.playDoorOpen();
    setSceneMode('entering-hall');
    triggerWarmFlash();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    transitionTimerRef.current = window.setTimeout(
      () => {
        setSceneMode('hall');
      },
      prefersReduced ? 120 : 1250
    );
  }, [triggerWarmFlash]);

  const handleSkipIntro = useCallback(() => {
    clearPendingTimer();
    soundEngine.playClick();
    setSceneMode('hall');
  }, []);

  const handleSelectDoor = useCallback(
    (id: DoorId) => {
      clearPendingTimer();
      soundEngine.playDoorOpen();
      setHoveredDoorId(null);

      if (sceneMode === 'room') {
        setActiveDoorId(id);
        if (roomScrollRef.current) {
          roomScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      setActiveDoorId(id);
      setSceneMode('entering-door');
      triggerWarmFlash();

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      transitionTimerRef.current = window.setTimeout(
        () => {
          setSceneMode('room');
        },
        prefersReduced ? 100 : 880
      );
    },
    [sceneMode, triggerWarmFlash]
  );

  const handleReturnToHall = useCallback(() => {
    clearPendingTimer();
    soundEngine.playClick();
    setActiveDoorId(null);
    setHoveredDoorId(null);
    setSceneMode('hall');
  }, []);

  // Keyboard shortcuts: 1-6 in Hall, Ctrl+Shift+A for Admin
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setAdminOpen((v) => !v);
        return;
      }
      if (e.key === 'Escape' && adminOpen) {
        setAdminOpen(false);
        return;
      }
      if (sceneMode === 'hall' && !adminOpen) {
        const index = Number(e.key) - 1;
        if (index >= 0 && index < DOORS.length) {
          handleSelectDoor(DOORS[index].id);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sceneMode, adminOpen, handleSelectDoor]);

  const activeDoorIndex = activeDoorId ? DOORS.findIndex((d) => d.id === activeDoorId) : -1;
  const prevDoor = activeDoorIndex > 0 ? DOORS[activeDoorIndex - 1] : null;
  const nextDoor =
    activeDoorIndex >= 0 && activeDoorIndex < DOORS.length - 1
      ? DOORS[activeDoorIndex + 1]
      : null;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#08090D] text-[#F5F5F5]">
      <CustomCursor />

      {/* Persistent 3D Architectural Environment */}
      <InfiniteScene3D
        mode={sceneMode}
        activeDoorId={activeDoorId}
        hoveredDoorId={hoveredDoorId}
        onHoverDoor={setHoveredDoorId}
        onSelectDoor={handleSelectDoor}
      />

      {/* Warm Threshold Light Transition Veil */}
      <div
        ref={portalFlashRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 bg-[radial-gradient(circle_at_center,rgba(201,167,106,0.9),rgba(8,9,13,0.95))] opacity-0"
      />

      {/* Top Navigation (visible after leaving Intro) */}
      {sceneMode !== 'intro' && sceneMode !== 'entering-hall' && (
        <Navigation
          activeDoorId={sceneMode === 'room' ? activeDoorId : null}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onOpenAdmin={() => setAdminOpen(true)}
          onReturnToHall={handleReturnToHall}
          onSelectDoor={handleSelectDoor}
        />
      )}

      {/* Stage 1: Cinematic Intro Screen */}
      {(sceneMode === 'intro' || sceneMode === 'entering-hall') && (
        <IntroScreen
          isEntering={sceneMode === 'entering-hall'}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onEnter={handleEnterHall}
          onSkip={handleSkipIntro}
        />
      )}

      {/* Stage 2: Infinite Hall HUD */}
      {(sceneMode === 'hall' || sceneMode === 'entering-door') && (
        <InfiniteHallHUD
          hoveredDoorId={hoveredDoorId}
          openingDoorId={sceneMode === 'entering-door' ? activeDoorId : null}
          onHoverDoor={setHoveredDoorId}
          onSelectDoor={handleSelectDoor}
        />
      )}

      {/* Stage 3: Active Door Room Content */}
      <AnimatePresence mode="wait">
        {sceneMode === 'room' && activeDoorId && (
          <motion.main
            key={activeDoorId}
            ref={roomScrollRef}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 overflow-y-auto bg-[#08090D]/92 pt-16"
          >
            {activeDoorId === 'about' && (
              <AboutSection profile={profile} onNavigateDoor={handleSelectDoor} />
            )}
            {activeDoorId === 'skills' && <SkillsSection onNavigateDoor={handleSelectDoor} />}
            {activeDoorId === 'projects' && (
              <ProjectsSection projects={projects} onOpenAdmin={() => setAdminOpen(true)} />
            )}
            {activeDoorId === 'journey' && <JourneySection onNavigateDoor={handleSelectDoor} />}
            {activeDoorId === 'goals' && <GoalsSection onNavigateDoor={handleSelectDoor} />}
            {activeDoorId === 'contact' && <ContactSection />}

            {/* Room Footer Navigation & Final Tagline */}
            <footer className="mx-auto mt-8 max-w-6xl border-t border-white/10 px-6 py-10 md:px-10">
              <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                <div className="flex items-center gap-3">
                  {prevDoor && (
                    <button
                      type="button"
                      onClick={() => handleSelectDoor(prevDoor.id)}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#11131A] px-4 py-2.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#C9A76A]/55 hover:text-[#C9A76A] whitespace-nowrap shrink-0"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>
                        {prevDoor.number} · {prevDoor.title}
                      </span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleReturnToHall}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C9A76A]/45 bg-[#11131A] px-5 py-2.5 text-xs font-semibold text-[#C9A76A] transition-colors hover:bg-[#C9A76A] hover:text-[#08090D] whitespace-nowrap shrink-0"
                >
                  <Grid2x2 className="h-3.5 w-3.5" />
                  <span>Asosiy zalga qaytish</span>
                </button>

                <div className="flex items-center gap-3">
                  {nextDoor && (
                    <button
                      type="button"
                      onClick={() => handleSelectDoor(nextDoor.id)}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#11131A] px-4 py-2.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#C9A76A]/55 hover:text-[#C9A76A] whitespace-nowrap shrink-0"
                    >
                      <span>
                        {nextDoor.number} · {nextDoor.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-[#999DA8] sm:flex-row sm:text-left">
                <p>“{profile.finalTagline}”</p>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setAdminOpen(true)}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#999DA8] transition-colors hover:text-[#C9A76A]"
                  >
                    <Shield className="h-3 w-3" />
                    <span>Admin</span>
                  </button>
                  <span aria-hidden="true">·</span>
                  <p className="font-mono text-[11px]">
                    {profile.fullName} · THE INFINITE DOOR
                  </p>
                </div>
              </div>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Persistent Bottom-Right Controls (Admin + Sound) */}
      {sceneMode !== 'intro' && sceneMode !== 'entering-hall' && (
        <SoundControlButton
          soundEnabled={soundEnabled}
          onToggle={handleToggleSound}
          onOpenAdmin={() => setAdminOpen(true)}
        />
      )}

      {/* Admin CMS Modal */}
      <AdminPanel
        isOpen={adminOpen}
        token={adminToken}
        projects={projects}
        profile={profile}
        onClose={() => setAdminOpen(false)}
        onTokenChange={setAdminToken}
        onProjectsUpdated={setProjects}
        onProfileUpdated={setProfile}
      />
    </div>
  );
}
