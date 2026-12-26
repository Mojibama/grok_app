import { Download, Volume2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { downloadPronunciation, speak } from "@/lib/speech";

export function ListenButton({
  text,
  label = "Listen",
  className,
  downloadable = false,
  downloadName,
}: {
  text: string;
  label?: string;
  className?: string;
  downloadable?: boolean;
  downloadName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      <button
        type="button"
        className="inline-flex h-11 items-center gap-2 rounded-sm border border-line bg-card px-3 text-sm font-medium text-ink transition-[background-color,transform] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:bg-paper-deep active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        onClick={() => speak(text)}
        aria-label={`${label}: ${text}`}
      >
        <Volume2 className="size-4" aria-hidden="true" />
        {label}
      </button>
      {downloadable ? (
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-line bg-card text-ink transition-[background-color,transform] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:bg-paper-deep active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          onClick={() => void downloadPronunciation(text, downloadName || text.slice(0, 24))}
          aria-label={`Download pronunciation: ${text}`}
          title="Download pronunciation (MP3)"
        >
          <Download className="size-4" aria-hidden="true" />
        </button>
      ) : null}
    </span>
  );
}
