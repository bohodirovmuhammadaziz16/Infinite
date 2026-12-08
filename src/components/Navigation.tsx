import { useState } from 'react';
import { ArrowLeft, Menu, Shield, Volume2, VolumeX, X } from 'lucide-react';
import { DOORS, DoorId } from '../data/portfolioData';

interface NavigationProps {
  activeDoorId: DoorId | null;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenAdmin: () => void;
  onReturnToHall: () => void;
  onSelectDoor: (id: DoorId) => void;
}

const NAV_LINKS: { id: DoorId; label: string }[] = [
  { id: 'about', label: 'Haqimda' },
  { id: 'skills', label: "Ko'nikmalar" },
  { id: 'projects', label: 'Loyihalar' },
  { id: 'journey', label: "Yo'lim" },
  { id: 'goals', label: 'Maqsadlar' },
];

export default function Navigation({
  activeDoorId,
  soundEnabled,
  onToggleSound,
  onOpenAdmin,
  onReturnToHall,
  onSelectDoor,
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: DoorId) => {
    setMobileMenuOpen(false);
    onSelectDoor(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#08090D]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 md:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onReturnToHall();
          }}
          className="font-display text-base font-semibold tracking-[0.14em] text-[#F5F5F5] transition-colors hover:text-[#C9A76A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
        >
          THE INFINITE DOOR
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#999DA8]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeDoorId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A] ${
                  isActive
                    ? 'text-[#C9A76A]'
                    : 'hover:text-[#F5F5F5]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[#C9A76A]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          {activeDoorId ? (
            <button
              type="button"
              onClick={onReturnToHall}
              className="inline-flex items-center gap-2 rounded-lg border border-[#C9A76A]/55 bg-[#11131A] px-4 py-2 text-xs font-semibold text-[#F5F5F5] transition-colors hover:bg-[#C9A76A] hover:text-[#08090D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Zalga qaytish</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="rounded-lg bg-[#C9A76A] px-4 py-2 text-xs font-semibold text-[#08090D] transition-colors hover:bg-[#d8b87d] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
            >
              Bog‘lanish
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#11131A] text-[#F5F5F5] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobil navigatsiya"
          className="border-t border-white/10 bg-[#08090D] px-5 py-4 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {DOORS.map((door) => {
              const isActive = activeDoorId === door.id;
              return (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => handleLinkClick(door.id)}
                  className={`flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-[#C9A76A] bg-[#C9A76A]/15 text-[#C9A76A]'
                      : 'border-white/10 bg-[#11131A] text-[#F5F5F5]'
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#C9A76A] tabular-nums">
                    {door.number}
                  </span>
                  <span className="truncate">{door.title}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={onToggleSound}
              className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#11131A] px-3 py-2.5 text-xs font-medium text-[#F5F5F5]"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[#C9A76A]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-[#999DA8]" />
              )}
              <span>{soundEnabled ? 'Ovoz yoqiq' : "Ovoz o'chiq"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#11131A] px-3 py-2.5 text-xs font-medium text-[#C9A76A]"
            >
              <Shield className="h-3.5 w-3.5" />
              <span>Admin</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
