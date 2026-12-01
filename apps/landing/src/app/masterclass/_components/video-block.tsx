import { Case } from "@lpe/ui";
import { masterclass } from "@/content/masterclass";

const copy = masterclass.video;

/** Le lecteur. Tant que `embedUrl` est vide, un emplacement visible tient sa place. */
export function VideoBlock() {
  return (
    <Case className="aspect-video w-full">
      {copy.embedUrl ? (
        <iframe
          src={copy.embedUrl}
          title={copy.player.iframeTitle}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <div className="bd-screen absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <span className="bd-play" aria-hidden>
            <svg viewBox="0 0 24 24" className="ml-1 size-7 fill-current">
              <path d="M6 4l14 8-14 8z" />
            </svg>
          </span>
          <p className="font-title text-xl font-black italic uppercase">{copy.player.placeholderTitle}</p>
          <p className="max-w-[44ch] font-mono text-[11px] uppercase opacity-80">{copy.player.placeholderText}</p>
        </div>
      )}
    </Case>
  );
}
