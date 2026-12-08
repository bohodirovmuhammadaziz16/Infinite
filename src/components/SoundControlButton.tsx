import { Shield, Volume2, VolumeX } from 'lucide-react';

interface SoundControlButtonProps {
  soundEnabled: boolean;
  onToggle: () => void;
  onOpenAdmin: () => void;
}

export default function SoundControlButton({
  soundEnabled,
  onToggle,
  onOpenAdmin,
}: SoundControlButtonProps) {
  return (
    <div className="fixed bottom-5 right-5 z-40 hidden md:flex items-center gap-2">
      <button
        type="button"
        onClick={onOpenAdmin}
        aria-label="Admin boshqaruv paneli"
        className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#11131A]/95 px-3.5 py-2 text-xs font-medium text-[#999DA8] shadow-lg transition-colors hover:border-[#C9A76A]/55 hover:text-[#C9A76A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
      >
        <Shield className="h-3.5 w-3.5 text-[#C9A76A]" />
        <span>Admin</span>
      </button>

      <button
        type="button"
        onClick={onToggle}
        aria-label={soundEnabled ? "Ovozni o'chirish" : 'Ovozni yoqish'}
        className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#11131A]/95 px-3.5 py-2 text-xs font-medium text-[#F5F5F5] shadow-lg transition-colors hover:border-[#C9A76A]/55 hover:text-[#C9A76A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
      >
        {soundEnabled ? (
          <Volume2 className="h-3.5 w-3.5 text-[#C9A76A]" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-[#999DA8]" />
        )}
        <span>{soundEnabled ? 'Ovoz yoqiq' : "Ovoz o'chiq"}</span>
      </button>
    </div>
  );
}
