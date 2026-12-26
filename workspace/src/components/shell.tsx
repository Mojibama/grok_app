import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, House, Layers, Library, MessagesSquare, PenLine, Quote } from "lucide-react";
import type { ReactNode } from "react";
import { useHydrated } from "@/lib/progress";
import { cn } from "@/lib/cn";

const NAV = [
  { to: "/", label: "Studio", icon: House, mobile: true },
  { to: "/verbs", label: "Verbs", icon: BookOpen, mobile: true },
  { to: "/practice", label: "Drill", icon: PenLine, mobile: false },
  { to: "/phrases", label: "Phrases", icon: Quote, mobile: true },
  { to: "/leitner", label: "Leitner", icon: Layers, mobile: true },
  { to: "/talk", label: "Talk", icon: MessagesSquare, mobile: true },
  { to: "/grammar", label: "Grammar", icon: Library, mobile: false },
] as const;

function isActive(path: string, href: string) {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

export function Shell({ children }: { children: ReactNode }) {
  useHydrated();
  const path = useRouterState({ select: (state) => state.location.pathname });

  return (
    <div className="min-h-screen md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col border-r border-line bg-card px-4 py-6 md:flex">
        <Link to="/" className="px-2">
          <p className="font-display text-2xl text-ink">Premiers Pas</p>
          <p className="mt-1 text-sm text-muted">French, from the first verbs.</p>
        </Link>
        <nav className="mt-8 grid gap-1" aria-label="Primary">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(path, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors duration-[var(--motion-quick)]",
                  active ? "bg-accent-soft text-accent" : "text-ink hover:bg-paper-deep",
                )}
                aria-current={active ? "page" : undefined}
              >
                <Icon className="size-4" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <p className="mt-auto px-2 pt-8 text-xs leading-5 text-muted">
          Verb tables and phrases adapted from Learn French for Beginners by Avtar Singh, CC BY-SA
          4.0. Conversations here are original.
        </p>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-20 border-b border-line bg-paper px-4 py-3 md:hidden">
          <Link to="/" className="font-display text-xl text-ink">
            Premiers Pas
          </Link>
        </header>
        <main className="mx-auto w-full max-w-3xl px-4 py-6 pb-28 md:px-8 md:py-10 md:pb-12">{children}</main>
      </div>

      <nav
        className="safe-bottom fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card md:hidden"
        aria-label="Primary"
      >
        <ul className="grid grid-cols-5">
          {NAV.filter((item) => item.mobile).slice(0, 5).map((item) => {
            const Icon = item.icon;
            const active = isActive(path, item.to);
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium",
                    active ? "text-accent" : "text-muted",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className="size-5" aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
