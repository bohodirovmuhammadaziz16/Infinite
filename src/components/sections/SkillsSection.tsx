import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DoorId, SKILLS } from '../../data/portfolioData';

interface SkillsSectionProps {
  onNavigateDoor: (id: DoorId) => void;
}

function SkillIcon({ id, accent }: { id: string; accent: string }) {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
          <polygon
            points="7,5 33,5 30,31 20,35 10,31"
            fill="none"
            stroke={accent}
            strokeWidth="1.75"
          />
          <polyline
            points="27,12 14,12 14.5,19 25.5,19 24.5,26 20,27.5 15.5,26 15,23"
            fill="none"
            stroke="#F5F5F5"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
          <polygon
            points="7,5 33,5 30,31 20,35 10,31"
            fill="none"
            stroke={accent}
            strokeWidth="1.75"
          />
          <polyline
            points="13,12 27,12 16,19 26,19 25,26 20,28 15,26 14.5,23"
            fill="none"
            stroke="#F5F5F5"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="28"
            height="28"
            rx="4"
            fill="none"
            stroke={accent}
            strokeWidth="1.75"
          />
          <path
            d="M17 17v9c0 2-1 3-3 3-1.2 0-2-.5-2.5-1.3"
            fill="none"
            stroke="#F5F5F5"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M28 18.2c-.6-.9-1.6-1.3-2.7-1.3-1.5 0-2.5.8-2.5 2 0 1.4 1.1 1.9 2.7 2.5 1.6.6 2.8 1.2 2.8 3 0 1.7-1.3 2.8-3.3 2.8-1.5 0-2.7-.6-3.4-1.6"
            fill="none"
            stroke="#F5F5F5"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'react':
    default:
      return (
        <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
          <circle cx="20" cy="20" r="2.8" fill={accent} />
          <ellipse
            cx="20"
            cy="20"
            rx="14"
            ry="5.5"
            fill="none"
            stroke="#F5F5F5"
            strokeOpacity="0.85"
            strokeWidth="1.35"
          />
          <ellipse
            cx="20"
            cy="20"
            rx="14"
            ry="5.5"
            transform="rotate(60 20 20)"
            fill="none"
            stroke={accent}
            strokeWidth="1.35"
          />
          <ellipse
            cx="20"
            cy="20"
            rx="14"
            ry="5.5"
            transform="rotate(120 20 20)"
            fill="none"
            stroke="#F5F5F5"
            strokeOpacity="0.65"
            strokeWidth="1.35"
          />
        </svg>
      );
  }
}

export default function SkillsSection({ onNavigateDoor }: SkillsSectionProps) {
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
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#607DAB] tabular-nums">
            <span>02</span>
            <span aria-hidden="true">·</span>
            <span>KO‘NIKMALARIM</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl text-balance">
            Texnologiyalar va ijodiy vositalar
          </h1>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#999DA8]">
          Har bir loyihada toza tuzilma, moslashuvchan dizayn va interaktiv funksionallikni yaratishda foydalanadigan asosiy texnologiyalarim.
        </p>
      </motion.div>

      {/* 4 Interactive Technology Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {SKILLS.map((skill, index) => (
          <motion.article
            key={skill.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#11131A]/90 p-7 transition-colors duration-200 hover:border-[#C9A76A]/55"
          >
            {/* Subtle animated architectural scan line on hover */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-40 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: `linear-gradient(90deg, transparent, ${skill.accent}, transparent)`,
              }}
            />

            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-[#08090D] transition-transform duration-300 group-hover:scale-105">
                  <SkillIcon id={skill.id} accent={skill.accent} />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                    {skill.name}
                  </h2>
                  <div className="mt-1 flex items-center gap-2 text-xs font-mono">
                    <span
                      className={
                        skill.isLearning ? 'text-[#C9A76A] font-medium' : 'text-[#607DAB]'
                      }
                    >
                      {skill.status}
                    </span>
                  </div>
                </div>
              </div>

              <span className="font-mono text-xs text-[#999DA8] tabular-nums">
                0{index + 1}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#999DA8]">{skill.description}</p>

            {/* Animated kinetic rhythm bar (no invented percentages) */}
            <div className="mt-6 space-y-3">
              <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: skill.isLearning ? '0%' : '0%' }}
                  transition={{ duration: 0.9, delay: 0.15 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full transition-transform duration-500 group-hover:scale-x-105 origin-left"
                  style={{
                    width: skill.isLearning ? '62%' : '100%',
                    background: `linear-gradient(90deg, ${skill.accent}44, ${skill.accent})`,
                  }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#999DA8]">
                {skill.focusAreas.map((area, areaIdx) => (
                  <span key={area} className="inline-flex items-center gap-3">
                    {areaIdx > 0 && <span aria-hidden="true">·</span>}
                    <span className="text-[#F5F5F5]/80">{area}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Next Door CTA */}
      <div className="mt-10 flex items-center justify-end">
        <button
          type="button"
          onClick={() => onNavigateDoor('projects')}
          className="inline-flex items-center gap-2.5 rounded-lg border border-[#C9A76A]/45 bg-[#11131A] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:bg-[#C9A76A] hover:text-[#08090D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
        >
          <span>03-eshik: 18 ta loyihani ko‘rish</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
