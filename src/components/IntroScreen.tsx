import { motion } from 'motion/react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';

interface IntroScreenProps {
  isEntering: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onEnter: () => void;
  onSkip: () => void;
}

export default function IntroScreen({
  isEntering,
  soundEnabled,
  onToggleSound,
  onEnter,
  onSkip,
}: IntroScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: isEntering ? 0 : 1 }}
      transition={{ duration: isEntering ? 0.9 : 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-20 flex flex-col justify-between px-6 py-8 md:px-12 md:py-10 pointer-events-none"
      aria-label="Kirish ekrani"
    >
      {/* Top minimal bar */}
      <div className="flex items-center justify-between pointer-events-auto">
        <span className="font-mono text-xs tracking-[0.2em] text-[#999DA8] tabular-nums">
          BOHODIROV MUHAMMADAZIZ
        </span>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onToggleSound}
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#11131A]/90 px-3.5 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#C9A76A]/50 hover:text-[#C9A76A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
            aria-label={soundEnabled ? "Ovozni o'chirish" : 'Ovozni yoqish'}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#C9A76A]" /> : <VolumeX className="h-3.5 w-3.5 text-[#999DA8]" />}
            <span>{soundEnabled ? 'Ovoz yoqiq' : "Ovoz o'chiq"}</span>
          </button>

          <button
            type="button"
            onClick={onSkip}
            className="text-xs font-medium text-[#999DA8] underline-offset-4 transition-colors hover:text-[#F5F5F5] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
          >
            Kirishni o‘tkazib yuborish
          </button>
        </div>
      </div>

      {/* Center / Lower Editorial Focal Anchor keeping 3D Door clear */}
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center pointer-events-auto pb-4 md:pb-8">
        <p className="mb-3 font-mono text-xs tracking-[0.28em] text-[#C9A76A]">
          FRONTEND DEVELOPER PORTFOLIOSI
        </p>

        <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl md:text-6xl text-balance">
          THE INFINITE DOOR
        </h1>

        <p className="mt-4 max-w-md text-base text-[#999DA8] sm:text-lg">
          “Har bir eshik — yangi imkoniyat.”
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onEnter}
            disabled={isEntering}
            className="group inline-flex items-center gap-3 rounded-lg border border-[#C9A76A]/70 bg-[#C9A76A] px-7 py-3.5 text-sm font-semibold tracking-wider text-[#08090D] transition-all duration-200 hover:bg-[#d8b87d] hover:shadow-[0_0_28px_rgba(201,167,106,0.35)] disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
          >
            <span>OLAMGA KIRISH</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
