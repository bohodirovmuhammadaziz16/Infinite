import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code2, Layers } from 'lucide-react';
import { DeveloperProfile, DoorId } from '../../data/portfolioData';

interface AboutSectionProps {
  profile: DeveloperProfile;
  onNavigateDoor: (id: DoorId) => void;
}

export default function AboutSection({ profile, onNavigateDoor }: AboutSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10 md:px-10 md:py-14">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Profile Content */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between lg:col-span-7"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#C9A76A] tabular-nums">
              <span>01</span>
              <span aria-hidden="true">·</span>
              <span>MEN HAQIMDA</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#999DA8]">{profile.profession}</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl text-balance">
              {profile.greeting}
            </h1>

            <div className="mt-6 border-y border-white/10 py-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="font-display text-xl font-medium text-[#F5F5F5]">
                  {profile.fullName}
                </span>
                <span className="font-mono text-xs tracking-wider text-[#607DAB]">
                  {profile.profession}
                </span>
              </div>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#999DA8]">
                {profile.bio}
              </p>
            </div>

            {/* Interests */}
            <div className="mt-8">
              <h2 className="font-display text-sm font-semibold tracking-wider text-[#F5F5F5]">
                Qiziqishlar va ijodiy yo‘nalishlar
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {profile.interests.map((interest, idx) => (
                  <div
                    key={interest}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11131A]/85 px-4 py-3 text-sm text-[#F5F5F5]/90 transition-colors hover:border-[#C9A76A]/45"
                  >
                    <span className="font-mono text-xs text-[#C9A76A] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigateDoor('projects')}
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#C9A76A] px-5 py-3 text-sm font-semibold text-[#08090D] transition-colors hover:bg-[#d8b87d] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
            >
              <span>Loyihalarni ko‘rish</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateDoor('skills')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#11131A] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#C9A76A]/50 hover:text-[#C9A76A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
            >
              <span>Ko‘nikmalarga o‘tish</span>
            </button>
          </div>
        </motion.div>

        {/* Right Architectural Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-[#C9A76A]/30 bg-[#11131A] shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
            {!imgFailed ? (
              <img
                src={profile.portraitUrl}
                alt="Bohodirov Muhammadaziz — Frontend Developer"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141722] to-[#08090D] p-8 text-center">
                <Code2 className="h-12 w-12 text-[#C9A76A]" />
                <p className="mt-4 font-display text-xl font-semibold text-[#F5F5F5]">
                  {profile.fullName}
                </p>
                <p className="mt-1 text-sm text-[#999DA8]">{profile.profession}</p>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/20 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center gap-2 font-mono text-xs text-[#C9A76A]">
                <Layers className="h-3.5 w-3.5" />
                <span>PROFIL KARTASI</span>
              </div>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#F5F5F5]">
                {profile.fullName}
              </p>
              <p className="mt-0.5 flex items-center gap-2 text-xs text-[#999DA8]">
                <span>{profile.profession}</span>
                <span aria-hidden="true">·</span>
                <span>Dizayn va kod uyg‘unligi</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
