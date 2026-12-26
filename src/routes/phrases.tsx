import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { expressions, expressionsInTheme, themes } from "@/data/expressions";
import { ChoiceList } from "@/components/choices";
import { ListenButton } from "@/components/listen";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { buildPhraseQuestions, type Question } from "@/lib/quiz";
import { useHydrated, useProgress } from "@/lib/progress";

type PhraseSearch = { theme?: string; q?: string };

export const Route = createFileRoute("/phrases")({
  validateSearch: (search: Record<string, unknown>): PhraseSearch => ({
    theme: typeof search.theme === "string" && search.theme ? search.theme : "greetings",
    q: typeof search.q === "string" ? search.q : "",
  }),
  component: PhrasesPage,
});

function PhrasesPage() {
  const initial = Route.useSearch();
  const hydrated = useHydrated();
  const knownPhrases = useProgress((state) => state.knownPhrases);
  const togglePhrase = useProgress((state) => state.togglePhrase);
  const [theme, setTheme] = useState(initial.theme || "greetings");
  const [query, setQuery] = useState(initial.q || "");
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [round, setRound] = useState<Question[] | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return expressionsInTheme(theme).filter((item) => {
      if (!needle) return true;
      return `${item.fr} ${item.en} ${item.cue}`.toLowerCase().includes(needle);
    });
  }, [theme, query]);

  const question = round?.[index];
  const finished = round !== null && index >= round.length;

  return (
    <div>
      <p className="text-sm font-medium text-accent">Everyday French</p>
      <h1 className="mt-2 text-4xl text-ink">One hundred phrases</h1>
      <p className="mt-3 max-w-xl text-muted">
        What people actually say in a shop, on the street, and at the start of a conversation. Mark
        the ones you want to keep.
      </p>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
        <Chip active={theme === "all"} onClick={() => setTheme("all")}>
          All
        </Chip>
        {themes.map((item) => (
          <Chip key={item.id} active={theme === item.id} onClick={() => setTheme(item.id)}>
            {item.title}
          </Chip>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter this list"
          className="h-12 w-full rounded-md border border-line bg-card px-4 text-base placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          suppressHydrationWarning
        />
        <Button
          variant="secondary"
          className="shrink-0"
          onClick={() => {
            const questions = buildPhraseQuestions(filtered, 8);
            setRound(questions);
            setIndex(0);
            setPicked(null);
            setCorrectCount(0);
          }}
          disabled={filtered.length < 4}
        >
          Quiz these
        </Button>
      </div>

      {round && !finished && question ? (
        <div className="mt-4 rounded-xl border border-line bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm tabular-nums text-muted">
              {index + 1} / {round.length}
            </p>
            <button type="button" className="text-sm font-medium text-muted" onClick={() => setRound(null)}>
              Close quiz
            </button>
          </div>
          <h2 className="mt-3 font-display text-3xl">{question.prompt}</h2>
          <div className="mt-4">
            <ChoiceList
              choices={question.choices}
              picked={picked}
              answer={question.answer}
              onPick={(choice) => {
                if (picked !== null) return;
                setPicked(choice);
                if (choice === question.answer) setCorrectCount((count) => count + 1);
              }}
            />
          </div>
          {picked !== null ? (
            <div className="mt-4">
              <p className="text-sm text-muted">{question.pron}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <ListenButton text={question.choices[question.answer] ?? ""} />
                <Button
                  variant="secondary"
                  onClick={() => {
                    setIndex(index + 1);
                    setPicked(null);
                  }}
                >
                  {index + 1 >= round.length ? "Score" : "Next"}
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {finished && round ? (
        <div className="mt-4 rounded-xl border border-line bg-accent-soft p-5">
          <h2 className="text-2xl">
            {correctCount} of {round.length}
          </h2>
          <Button className="mt-3" variant="secondary" onClick={() => setRound(null)}>
            Back to the list
          </Button>
        </div>
      ) : null}

      {round ? null : (
      <ul className="mt-6 grid gap-3">
        {filtered.map((item) => {
          const shown = open[item.id];
          const known = hydrated && knownPhrases[item.id];
          return (
            <li key={item.id} className="rounded-xl border border-line bg-card p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium capitalize text-muted">{item.register}</p>
                  <h2 className="mt-1 font-display text-2xl">{item.fr}</h2>
                  <p className="mt-1 text-sm text-muted">{item.pron}</p>
                </div>
                <ListenButton text={item.fr.includes("…") ? item.example.fr : item.fr} label="Hear" />
              </div>
              {shown ? (
                <div className="mt-3 text-sm">
                  <p>{item.en}</p>
                  {item.literal ? <p className="mt-1 text-muted">Literally: {item.literal}</p> : null}
                  <p className="mt-3 font-medium">{item.example.fr}</p>
                  <p className="text-muted">{item.example.en}</p>
                  {item.note ? <p className="mt-2 text-muted">{item.note}</p> : null}
                </div>
              ) : (
                <p className="mt-3 text-sm text-muted">{item.cue || "Tap to see the meaning."}</p>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="secondary" onClick={() => setOpen((state) => ({ ...state, [item.id]: !shown }))}>
                  {shown ? "Hide meaning" : "Show meaning"}
                </Button>
                <Button variant={known ? "primary" : "ghost"} onClick={() => togglePhrase(item.id)}>
                  {known ? "Kept" : "Keep this"}
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
      )}
      {filtered.length === 0 ? <p className="mt-6 text-sm text-muted">Nothing matches that filter.</p> : null}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "h-10 shrink-0 rounded-full border px-3 text-sm font-medium transition-colors duration-[var(--motion-quick)]",
        active ? "border-accent bg-accent text-accent-fg" : "border-line bg-card text-ink hover:bg-paper-deep",
      )}
    >
      {children}
    </button>
  );
}
