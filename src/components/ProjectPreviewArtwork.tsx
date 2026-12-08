import { useState } from 'react';
import { Car, Code2, Compass, MapPin } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewArtworkProps {
  project: ProjectItem;
  large?: boolean;
}

export default function ProjectPreviewArtwork({
  project,
  large = false,
}: ProjectPreviewArtworkProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0B0D14]">
      {!imgError && project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={`${project.title} loyihasi ko‘rinishi`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141722] to-[#08090D] p-6 text-center">
          <Code2 className="h-9 w-9 text-[#C9A76A]" />
          <span className="mt-3 font-display text-base font-medium text-[#F5F5F5]">
            {project.title}
          </span>
        </div>
      )}

      {/* Measured contrast scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/90 via-[#08090D]/25 to-transparent" />

      {/* Subtle domain identity badge for specialized projects */}
      {project.previewVariant === 'plate' && (
        <div className="absolute left-3 top-3 flex items-center overflow-hidden rounded-md border border-[#C9A76A]/70 bg-[#F5F5F5] text-[#08090D] shadow-md">
          <span className="bg-[#11131A] px-2 py-1 font-mono text-[10px] font-bold text-[#C9A76A]">
            01
          </span>
          <span className="px-2.5 py-1 font-mono text-xs font-bold tracking-[0.14em]">
            A 777 AA
          </span>
          <span className="border-l border-[#08090D]/15 px-1.5 py-1 text-[9px] font-bold text-[#607DAB]">
            UZ
          </span>
        </div>
      )}

      {project.previewVariant === 'map' && (
        <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-[#C9A76A]/45 bg-[#08090D]/80 px-2.5 py-1 font-mono text-[10px] text-[#C9A76A]">
          <MapPin className="h-3 w-3" />
          <span>41.2995° N · 69.2401° E</span>
        </div>
      )}

      {project.previewVariant === 'weather' && (
        <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#08090D]/80 px-2.5 py-1 font-mono text-xs text-[#F5F5F5] tabular-nums">
          <span className="text-[#C9A76A]">+22°C</span>
          <span className="text-[10px] text-[#999DA8]">Toshkent</span>
        </div>
      )}

      {project.previewVariant === 'travel' && (
        <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#08090D]/80 px-2.5 py-1 font-mono text-[10px] text-[#F5F5F5]">
          <Compass className="h-3 w-3 text-[#C9A76A]" />
          <span>TAS → WORLD</span>
        </div>
      )}

      {project.previewVariant === 'bmw' && (
        <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-[#C9A76A]/40 bg-[#08090D]/80 px-2.5 py-1 font-mono text-[10px] text-[#C9A76A]">
          <Car className="h-3 w-3" />
          <span>M-SERIES STUDIO</span>
        </div>
      )}

      {/* Bottom architectural index strip */}
      <div
        className={`absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono ${
          large ? 'text-xs' : 'text-[11px]'
        } text-[#F5F5F5]/90`}
      >
        <span className="tabular-nums text-[#C9A76A]">{project.number}</span>
        <span className="truncate pl-3 text-right text-[#F5F5F5]/85">{project.title}</span>
      </div>
    </div>
  );
}
