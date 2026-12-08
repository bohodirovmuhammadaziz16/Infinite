import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DoorId, JOURNEY_MILESTONES } from '../../data/portfolioData';

interface JourneySectionProps {
  onNavigateDoor: (id: DoorId) => void;
}

export default function JourneySection({ onNavigateDoor }: JourneySectionProps) {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10 md:px-10 md:py-14">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="border-b border-white/10 pb-8"
      >
        <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#9FB3D1] tabular-nums">
          <span>04</span>
          <span aria-hidden="true">·</span>
          <span>MENING YO‘LIM</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl text-balance">
          Dasturlashdagi o‘sish bosqichlarim
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#999DA8] sm:text-base">
          Oddiy HTML teglaridan boshlab, amaliy veb-loyihalar va zamonaviy React arxitekturasigacha bo‘lgan uzluksiz o‘rganish sayohatim.
        </p>
      </motion.div>

      {/* Cinematic Vertical Timeline */}
      <div className="relative mt-12 space-y-6">
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-5 top-4 w-px bg-gradient-to-b from-[#C9A76A] via-[#607DAB]/50 to-transparent md:left-7"
        />

        {JOURNEY_MILESTONES.map((item, idx) => (
          <motion.article
            key={item.step}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative pl-14 md:pl-20"
          >
            {/* Milestone Node */}
            <div className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A76A]/60 bg-[#08090D] font-mono text-xs font-medium text-[#C9A76A] tabular-nums md:h-14 md:w-14 md:text-sm">
              {item.step}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#11131A]/90 p-6 transition-colors duration-200 hover:border-[#C9A76A]/45">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#607DAB]">
                <span>BOSQICH {item.step}</span>
                <span aria-hidden="true">·</span>
                <span>{item.phase}</span>
              </div>

              <h2 className="mt-2 font-display text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
                {item.title}
              </h2>

              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#999DA8] sm:text-base">
                {item.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Next Door CTA */}
      <div className="mt-10 flex items-center justify-end">
        <button
          type="button"
          onClick={() => onNavigateDoor('goals')}
          className="inline-flex items-center gap-2.5 rounded-lg border border-[#C9A76A]/45 bg-[#11131A] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:bg-[#C9A76A] hover:text-[#08090D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
        >
          <span>05-eshik: Maqsadlarim</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
