import { Volume2, VolumeX } from 'lucide-react';

/** Pause / resume the nasheed that started when the guest opened the invitation. */
export function MusicToggle({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      data-music
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? 'Pause nasheed' : 'Play nasheed'}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 inline-flex size-11 items-center justify-center rounded-full border border-wine/25 bg-paper/90 text-wine shadow-lg shadow-wine/10 backdrop-blur transition-colors hover:bg-paper"
    >
      {playing ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
    </button>
  );
}
