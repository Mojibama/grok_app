import { Volume2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { speak } from "@/lib/speech";

export function ListenButton({
  text,
  label = "Listen",
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex h-11 items-center gap-2 rounded-sm border border-line bg-card px-3 text-sm font-medium text-ink transition-[background-color,transform] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:bg-paper-deep active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className,
      )}
      onClick={() => speak(text)}
      aria-label={`${label}: ${text}`}
    >
      <Volume2 className="size-4" aria-hidden="true" />
      {label}
    </button>
  );
}
