import { motion } from 'motion/react';
import { ArrowRight, Compass } from 'lucide-react';
import { DoorId, GOALS } from '../../data/portfolioData';

interface GoalsSectionProps {
  onNavigateDoor: (id: DoorId) => void;
}

export default function GoalsSection({ onNavigateDoor }: GoalsSectionProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10 md:px-10 md:py-14">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end"
      >
        <div>
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#C9A76A] tabular-nums">
            <span>05</span>
            <span aria-hidden="true">·</span>
            <span>MAQSADLARIM</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl text-balance">
            Kelajakdagi rejalar va intilishlar
          </h1>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#999DA8]">
          Har bir yangi kun — tajribani chuqurlashtirish, murakkab tizimlarni o‘zlashtirish va foydali raqamli tajribalar yaratish imkoniyatidir.
        </p>
      </motion.div>

      {/* 6 Futuristic Architectural Goal Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {GOALS.map((goal, idx) => (
          <motion.article
            key={goal.number}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#11131A]/90 p-7 transition-all duration-200 hover:border-[#C9A76A]/60 hover:shadow-[0_20px_45px_rgba(0,0,0,0.45)]"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#C9A76A] tabular-nums">{goal.number}</span>
                <span className="text-[#607DAB]">{goal.horizon}</span>
              </div>

              <h2 className="mt-5 font-display text-xl font-semibold text-[#F5F5F5] transition-colors group-hover:text-[#C9A76A]">
                {goal.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#999DA8]">
                {goal.description}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#999DA8]">
              <span>Yo‘nalish</span>
              <Compass className="h-4 w-4 text-[#C9A76A] transition-transform duration-300 group-hover:rotate-45" />
            </div>
          </motion.article>
        ))}
      </div>

      {/* Next Door CTA */}
      <div className="mt-10 flex items-center justify-end">
        <button
          type="button"
          onClick={() => onNavigateDoor('contact')}
          className="inline-flex items-center gap-2.5 rounded-lg bg-[#C9A76A] px-5 py-3 text-sm font-semibold text-[#08090D] transition-colors hover:bg-[#d8b87d] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
        >
          <span>06-eshik: Bog‘lanish</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
