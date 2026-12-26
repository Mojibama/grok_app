import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { ListenButton } from "@/components/listen";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { type LeitnerCard, useHydrated, useProgress } from "@/lib/progress";
import { speak } from "@/lib/speech";

export const Route = createFileRoute("/leitner")({
  component: LeitnerPage,
});

function localDay(date = new Date()) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function LeitnerPage() {
  const hydrated = useHydrated();
  const cards = useProgress((s) => s.leitnerCards);
  const addCard = useProgress((s) => s.addLeitnerCard);
  const removeCard = useProgress((s) => s.removeLeitnerCard);
  const reviewCard = useProgress((s) => s.reviewLeitnerCard);

  const [fr, setFr] = useState("");
  const [en, setEn] = useState("");
  const [example, setExample] = useState("");
  const [mode, setMode] = useState<"list" | "review" | "speak">("list");
  const [reviewIndex, setReviewIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sentence, setSentence] = useState("");

  const today = localDay();
  const due = useMemo(
    () => (hydrated ? cards.filter((c) => c.nextReview <= today).sort((a, b) => a.box - b.box) : []),
    [cards, hydrated, today],
  );
  const byBox = useMemo(() => {
    const map: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const c of cards) map[c.box] = (map[c.box] ?? 0) + 1;
    return map;
  }, [cards]);

  const current = due[reviewIndex];

  function handleAdd(e: FormEvent) {
    e.preventDefault();
    if (!fr.trim() || !en.trim()) return;
    addCard({ fr: fr.trim(), en: en.trim(), example: example.trim() || undefined });
    setFr("");
    setEn("");
    setExample("");
  }

  function startReview() {
    setReviewIndex(0);
    setFlipped(false);
    setMode("review");
  }

  function answer(known: boolean) {
    if (!current) return;
    reviewCard(current.id, known);
    setFlipped(false);
    if (reviewIndex + 1 >= due.length) {
      setMode("list");
    } else {
      setReviewIndex((i) => i + 1);
    }
  }

  return (
    <div>
      <p className="text-sm font-medium text-accent">Spaced repetition</p>
      <h1 className="mt-2 text-4xl text-ink">Leitner boxes</h1>
      <p className="mt-3 max-w-xl text-muted">
        Add your own French words and phrases. Cards start in box 1 and move up when you know them,
        with longer gaps between reviews. Pronunciation can be played or downloaded as MP3.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <Button
          variant={mode === "list" ? "primary" : "secondary"}
          onClick={() => setMode("list")}
        >
          Cards ({cards.length})
        </Button>
        <Button
          variant={mode === "review" ? "primary" : "secondary"}
          onClick={startReview}
          disabled={!hydrated || due.length === 0}
        >
          Review due ({due.length})
        </Button>
        <Button
          variant={mode === "speak" ? "primary" : "secondary"}
          onClick={() => setMode("speak")}
        >
          Speak a sentence
        </Button>
      </div>

      {mode === "list" ? (
        <>
          <div className="mt-6 grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((box) => (
              <div
                key={box}
                className="rounded-lg border border-line bg-card px-2 py-3 text-center shadow-card"
              >
                <p className="text-xs font-medium text-muted">Box {box}</p>
                <p className="mt-1 font-display text-2xl text-ink">{byBox[box] ?? 0}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleAdd} className="mt-8 space-y-3 rounded-xl border border-line bg-card p-4 shadow-card">
            <p className="flex items-center gap-2 text-sm font-medium text-ink">
              <Plus className="size-4" /> Add a word or phrase
            </p>
            <label className="block">
              <span className="text-xs text-muted">French</span>
              <input
                value={fr}
                onChange={(e) => setFr(e.target.value)}
                placeholder="bonjour"
                className="mt-1 h-11 w-full rounded-md border border-line bg-paper px-3 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                required
              />
            </label>
            <label className="block">
              <span className="text-xs text-muted">English meaning</span>
              <input
                value={en}
                onChange={(e) => setEn(e.target.value)}
                placeholder="hello"
                className="mt-1 h-11 w-full rounded-md border border-line bg-paper px-3 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                required
              />
            </label>
            <label className="block">
              <span className="text-xs text-muted">Example sentence (optional)</span>
              <input
                value={example}
                onChange={(e) => setExample(e.target.value)}
                placeholder="Bonjour, comment ça va ?"
                className="mt-1 h-11 w-full rounded-md border border-line bg-paper px-3 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              />
            </label>
            <Button type="submit" disabled={!fr.trim() || !en.trim()}>
              Add to box 1
            </Button>
          </form>

          <ul className="mt-8 space-y-3">
            {!hydrated ? (
              <li className="text-sm text-muted">Loading…</li>
            ) : cards.length === 0 ? (
              <li className="rounded-lg border border-dashed border-line px-4 py-8 text-center text-sm text-muted">
                No cards yet. Add a French word above to start your Leitner deck.
              </li>
            ) : (
              cards
                .slice()
                .sort((a, b) => a.box - b.box || a.fr.localeCompare(b.fr))
                .map((card) => <CardRow key={card.id} card={card} onRemove={removeCard} />)
            )}
          </ul>
        </>
      ) : null}

      {mode === "review" ? (
        <div className="mt-8">
          {due.length === 0 || !current ? (
            <p className="text-muted">No cards due. Come back later.</p>
          ) : (
            <div className="mx-auto max-w-md">
              <p className="text-sm text-muted">
                Card {reviewIndex + 1} of {due.length} · Box {current.box}
              </p>
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="mt-4 flex min-h-[12rem] w-full flex-col items-center justify-center gap-3 rounded-xl border border-line bg-card p-6 text-center shadow-card transition-colors hover:bg-paper-deep"
              >
                {!flipped ? (
                  <>
                    <p className="font-display text-3xl text-ink">{current.fr}</p>
                    <p className="text-sm text-muted">Tap to reveal</p>
                  </>
                ) : (
                  <>
                    <p className="text-xl text-ink">{current.en}</p>
                    {current.example ? (
                      <p className="mt-2 text-sm italic text-muted">{current.example}</p>
                    ) : null}
                  </>
                )}
              </button>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <ListenButton text={current.fr} downloadable downloadName={current.fr} />
                {current.example ? (
                  <ListenButton text={current.example} label="Example" downloadable downloadName={`${current.fr}-ex`} />
                ) : null}
              </div>
              {flipped ? (
                <div className="mt-6 flex gap-3">
                  <Button variant="secondary" className="flex-1" onClick={() => answer(false)}>
                    Again
                  </Button>
                  <Button className="flex-1" onClick={() => answer(true)}>
                    Knew it
                  </Button>
                </div>
              ) : null}
            </div>
          )}
        </div>
      ) : null}

      {mode === "speak" ? (
        <div className="mt-8 space-y-4">
          <p className="text-muted">
            Type any French sentence or phrase. Play it with the device voice or download an MP3
            from Google Translate TTS.
          </p>
          <textarea
            value={sentence}
            onChange={(e) => setSentence(e.target.value)}
            rows={4}
            placeholder="Je voudrais un café, s'il vous plaît."
            className="w-full rounded-md border border-line bg-card px-4 py-3 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          />
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => speak(sentence)}
              disabled={!sentence.trim()}
            >
              Play pronunciation
            </Button>
            <ListenButton
              text={sentence}
              label="Play + download"
              downloadable
              downloadName="sentence"
              className={!sentence.trim() ? "pointer-events-none opacity-50" : undefined}
            />
          </div>
          <p className="text-xs text-muted">
            Tip: short phrases download more reliably. If the download is blocked by the browser,
            a new tab opens with the audio so you can save it from there.
          </p>
        </div>
      ) : null}
    </div>
  );
}

function CardRow({
  card,
  onRemove,
}: {
  card: LeitnerCard;
  onRemove: (id: string) => void;
}) {
  const due = card.nextReview <= localDay();
  return (
    <li className="flex flex-col gap-2 rounded-xl border border-line bg-card p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-display text-xl text-ink">{card.fr}</span>
          <span className="text-sm text-muted">{card.en}</span>
        </div>
        {card.example ? <p className="mt-1 text-sm italic text-muted">{card.example}</p> : null}
        <p className="mt-1 text-xs text-muted">
          Box {card.box}
          {due ? " · due today" : ` · next ${card.nextReview}`}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <ListenButton text={card.fr} downloadable downloadName={card.fr} />
        {card.example ? (
          <ListenButton text={card.example} label="Ex." downloadable downloadName={`${card.fr}-ex`} />
        ) : null}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-line text-muted hover:bg-paper-deep hover:text-ink"
          onClick={() => onRemove(card.id)}
          aria-label={`Remove ${card.fr}`}
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </li>
  );
}
