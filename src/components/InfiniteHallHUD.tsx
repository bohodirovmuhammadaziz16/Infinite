import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { DOORS, DoorConfig, DoorId } from '../data/portfolioData';

interface InfiniteHallHUDProps {
  hoveredDoorId: DoorId | null;
  openingDoorId: DoorId | null;
  onHoverDoor: (id: DoorId | null) => void;
  onSelectDoor: (id: DoorId) => void;
}

export default function InfiniteHallHUD({
  hoveredDoorId,
  openingDoorId,
  onHoverDoor,
  onSelectDoor,
}: InfiniteHallHUDProps) {
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const focusedDoor: DoorConfig | undefined =
    DOORS.find((d) => d.id === (openingDoorId || hoveredDoorId)) ?? undefined;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: openingDoorId ? 0 : 1 }}
      transition={{ duration: 0.45 }}
      className="fixed inset-0 z-20 flex flex-col justify-between pointer-events-none"
    >
      {/* Top breathing space below fixed navbar + contextual door caption */}
      <div className="pt-20 md:pt-24 px-6 flex flex-col items-center text-center">
        <div className="min-h-[64px] flex flex-col items-center justify-center">
          {focusedDoor ? (
            <motion.div
              key={focusedDoor.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none"
            >
              <div className="flex items-center justify-center gap-2.5 text-xs font-mono tracking-[0.2em] text-[#C9A76A] tabular-nums">
                <span>{focusedDoor.number}</span>
                <span aria-hidden="true">·</span>
                <span>{focusedDoor.architecturalStyle}</span>
              </div>
              <h2 className="mt-1 font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#F5F5F5]">
                {focusedDoor.title}
              </h2>
              <p className="mt-1 text-xs md:text-sm text-[#999DA8]">{focusedDoor.subtitle}</p>
            </motion.div>
          ) : (
            <div className="pointer-events-none">
              <p className="font-mono text-xs tracking-[0.2em] text-[#C9A76A]">
                CHEKSIZ ZAL · 6 TA ESHIK
              </p>
              <h1 className="mt-1 font-display text-xl md:text-2xl font-medium text-[#F5F5F5] text-balance">
                Kashf etish uchun istalgan eshikni tanlang
              </h1>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Touch-Friendly Door Grid (hidden on md+ where 3D corridor + bottom dock rule) */}
      <div className="md:hidden px-4 pb-6 pt-2 overflow-y-auto max-h-[68vh] pointer-events-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {DOORS.map((door) => (
            <button
              key={door.id}
              type="button"
              onClick={() => onSelectDoor(door.id)}
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#11131A]/95 p-4 text-left transition-all duration-200 hover:border-[#C9A76A]/60 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#C9A76A] tabular-nums">
                  <span>{door.number}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#999DA8]">{door.architecturalStyle}</span>
                </div>
                <div className="mt-1 font-display text-base font-semibold text-[#F5F5F5]">
                  {door.title}
                </div>
                <div className="mt-0.5 text-xs text-[#999DA8]">{door.subtitle}</div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#C9A76A] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Collapsible Bottom Control Dock (Zero Viewport Occlusion, solid/rgba surface without backdrop-blur over WebGL) */}
      <div className="hidden md:flex flex-col items-center pb-5 px-4 pointer-events-none">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="pointer-events-auto mb-2 inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-white/10 bg-[#11131A]/95 px-3.5 py-1 text-[11px] font-medium text-[#999DA8] transition-colors hover:text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="h-3.5 w-3.5 text-[#C9A76A]" />
              <span>Eshiklarni ko‘rsatish</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5 text-[#C9A76A]" />
              <span>Panelni yashirish</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <nav
            aria-label="Zal eshiklari"
            className="pointer-events-auto flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#11131A]/95 p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.65)] max-w-[min(940px,94vw)]"
          >
            {DOORS.map((door) => {
              const isActive = hoveredDoorId === door.id;
              return (
                <button
                  key={door.id}
                  type="button"
                  onMouseEnter={() => onHoverDoor(door.id)}
                  onMouseLeave={() => onHoverDoor(null)}
                  onFocus={() => onHoverDoor(door.id)}
                  onBlur={() => onHoverDoor(null)}
                  onClick={() => onSelectDoor(door.id)}
                  className={`group flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A] ${
                    isActive
                      ? 'bg-[#C9A76A] text-[#08090D] shadow-sm'
                      : 'text-[#F5F5F5]/85 hover:bg-white/5 hover:text-[#F5F5F5]'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#08090D]/80' : 'text-[#C9A76A]'
                    }`}
                  >
                    {door.number}
                  </span>
                  <span>{door.title}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </motion.div>
  );
}
