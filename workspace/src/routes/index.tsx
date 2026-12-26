import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { expressions } from "@/data/expressions";
import { lessonBlurb, lessons, verbs, verbsInLesson } from "@/data/verbs";
import { Button } from "@/components/ui/button";
import { useHydrated, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const hydrated = useHydrated();
  const mastery = useProgress((state) => state.mastery);
  const misses = useProgress((state) => state.misses);
  const knownPhrases = useProgress((state) => state.knownPhrases);
  const doneTalks = useProgress((state) => state.doneTalks);
  const streak = useProgress((state) => state.streak);
  const rounds = useProgress((state) => state.rounds);
  const reset = useProgress((state) => state.reset);
  const [query, setQuery] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  const knownCount = Object.values(knownPhrases).filter(Boolean).length;
  const talkCount = Object.values(doneTalks).filter(Boolean).length;
  const steadyVerbs = Object.values(mastery).filter((value) => value >= 3).length;

  const continueLesson =
    lessons.find((lesson) => verbsInLesson(lesson.id).some((verb) => (mastery[verb.id] ?? 0) < 3)) ??
    lessons[0];

  const needle = query.trim().toLowerCase();
  const verbHits = useMemo(() => {
    if (!needle) return [];
    return verbs
      .filter((verb) => `${verb.infinitive} ${verb.meaning}`.toLowerCase().includes(needle))
      .slice(0, 6);
  }, [needle]);
  const phraseHits = useMemo(() => {
    if (!needle) return [];
    return expressions
      .filter((item) => `${item.fr} ${item.en}`.toLowerCase().includes(needle))
      .slice(0, 6);
  }, [needle]);

  return (
    <div>
      <p className="text-sm font-medium text-accent">A studio for the first month</p>
      <h1 className="mt-2 max-w-xl text-4xl text-ink md:text-5xl">French, starting with the verbs you actually need.</h1>
      <p className="mt-4 max-w-xl text-muted">
        Twenty-five essential verbs, one hundred everyday phrases, six short conversations, and the
        grammar that holds them together. No account. Your progress stays on this device.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {continueLesson ? (
          <Button asChild size="lg">
            <Link to="/verbs">
              {steadyVerbs ? `Continue · ${continueLesson.title}` : "Start with the essentials"}
            </Link>
          </Button>
        ) : null}
        <Button asChild variant="secondary" size="lg">
          <Link to="/practice">Open a drill</Link>
        </Button>
        <Button asChild variant="secondary" size="lg">
          <Link to="/leitner">Leitner cards</Link>
        </Button>
      </div>

      <dl className="mt-8 grid grid-cols-3 overflow-hidden rounded-xl border border-line bg-card shadow-card">
        <Stat label="Day streak" value={hydrated ? String(streak) : "–"} />
        <Stat label="Verbs steady" value={hydrated ? `${steadyVerbs}/25` : "–"} />
        <Stat label="Phrases kept" value={hydrated ? `${knownCount}/100` : "–"} />
      </dl>

      <label className="mt-8 block">
        <span className="sr-only">Search verbs and phrases</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a verb or a phrase"
          className="h-12 w-full rounded-md border border-line bg-card px-4 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          suppressHydrationWarning
        />
      </label>

      {needle ? (
        <div className="mt-4 grid gap-6">
          <ResultGroup title="Verbs">
            {verbHits.length === 0 ? <p className="text-sm text-muted">No verbs match.</p> : null}
            {verbHits.map((verb) => (
              <Link
                key={verb.id}
                to="/verbs/$verbId"
                params={{ verbId: verb.id }}
                className="flex items-baseline justify-between gap-3 rounded-md px-1 py-2 hover:bg-paper-deep"
              >
                <span className="font-display text-xl">{verb.infinitive}</span>
                <span className="text-sm text-muted">{verb.meaning}</span>
              </Link>
            ))}
          </ResultGroup>
          <ResultGroup title="Phrases">
            {phraseHits.length === 0 ? <p className="text-sm text-muted">No phrases match.</p> : null}
            {phraseHits.map((item) => (
              <Link
                key={item.id}
                to="/phrases"
                search={{ theme: item.theme, q: item.fr }}
                className="block rounded-md px-1 py-2 hover:bg-paper-deep"
              >
                <span className="block">{item.fr}</span>
                <span className="text-sm text-muted">{item.en}</span>
              </Link>
            ))}
          </ResultGroup>
        </div>
      ) : (
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Path
            kicker="01"
            title="Verbs"
            body={lessonBlurb[1] ?? ""}
            href="/verbs"
            meta="5 short lessons"
          />
          <Path kicker="02" title="Drill" body="Eight questions. Miss one, and it comes back until you get it." href="/practice" meta={hydrated && misses.length ? `${misses.length} to review` : `${rounds} rounds so far`} />
          <Path kicker="03" title="Phrases" body="Greetings, shops, directions, small talk — with a way to say them." href="/phrases" meta="10 themes" />
          <Path kicker="04" title="Conversations" body="Café, bakery, station, hotel, a first hello, the market." href="/talk" meta={hydrated ? `${talkCount}/6 finished` : "6 scenes"} />
          <Path kicker="05" title="Grammar" body="Pronouns, articles, negation, questions, and the -er pattern." href="/grammar" meta="7 tables" />
        </div>
      )}

      <div className="mt-10 flex items-center justify-between gap-3 border-t border-line pt-4">
        <p className="text-xs leading-5 text-muted md:hidden">
          Verbs and phrases adapted from Learn French for Beginners by Avtar Singh, CC BY-SA 4.0.
        </p>
        {confirmReset ? (
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                reset();
                setConfirmReset(false);
              }}
            >
              Confirm reset
            </Button>
            <Button variant="ghost" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <Button variant="quiet" onClick={() => setConfirmReset(true)}>
            Reset progress
          </Button>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l border-line px-3 py-4 first:border-l-0 sm:px-5">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 font-display text-2xl tabular-nums text-ink">{value}</dd>
    </div>
  );
}

function ResultGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-sm font-medium text-muted">{title}</h2>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function Path({
  kicker,
  title,
  body,
  href,
  meta,
}: {
  kicker: string;
  title: string;
  body: string;
  href: "/verbs" | "/practice" | "/phrases" | "/talk" | "/grammar";
  meta: string;
}) {
  return (
    <Link
      to={href}
      className="flex flex-col rounded-xl border border-line bg-card p-5 shadow-card transition-colors duration-[var(--motion-quick)] hover:bg-paper-deep"
    >
      <span className="text-xs font-medium text-accent">{kicker}</span>
      <span className="mt-2 font-display text-2xl text-ink">{title}</span>
      <span className="mt-2 flex-1 text-sm leading-6 text-muted">{body}</span>
      <span className="mt-4 text-sm font-medium text-ink">{meta}</span>
    </Link>
  );
}
