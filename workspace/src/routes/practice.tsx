import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { lessons, verbById } from "@/data/verbs";
import { ChoiceList } from "@/components/choices";
import { ListenButton } from "@/components/listen";
import { Button } from "@/components/ui/button";
import { buildVerbQuestions, sourceVerbs, type Question } from "@/lib/quiz";
import { useHydrated, useProgress } from "@/lib/progress";

type PracticeSearch = {
  lesson?: number;
  verb?: string;
  review?: boolean;
};

export const Route = createFileRoute("/practice")({
  validateSearch: (search: Record<string, unknown>): PracticeSearch => ({
    lesson: Number(search.lesson) || 0,
    verb: typeof search.verb === "string" ? search.verb : "",
    review: search.review === true || search.review === "true" || search.review === "1",
  }),
  component: PracticePage,
});

function PracticePage() {
  const search = Route.useSearch();
  const lessonId = search.lesson ?? 0;
  const verbId = search.verb ?? "";
  const reviewMode = Boolean(search.review);
  const hydrated = useHydrated();
  const misses = useProgress((state) => state.misses);
  const recordAnswer = useProgress((state) => state.recordAnswer);
  const finishRound = useProgress((state) => state.finishRound);
  const [round, setRound] = useState<Question[] | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [reviewing, setReviewing] = useState(reviewMode);

  const focus = verbId ? verbById.get(verbId) : undefined;
  const lesson = lessons.find((item) => item.id === lessonId);
  const title = reviewMode ? "Review misses" : focus ? focus.infinitive : lesson ? lesson.title : "Mixed drill";

  function start(review: boolean) {
    const source = review ? [...verbById.values()] : sourceVerbs(lessonId, verbId);
    const bank = [...verbById.values()];
    const questions = buildVerbQuestions(source, bank, review ? misses : null, 8);
    setReviewing(review);
    setRound(questions);
    setIndex(0);
    setPicked(null);
    setCorrectCount(0);
  }

  const question = round?.[index];
  const finished = round !== null && (round.length === 0 || index >= round.length);

  return (
    <div>
      <p className="text-sm font-medium text-accent">Drill</p>
      <h1 className="mt-2 text-4xl text-ink">{title}</h1>
      <p className="mt-3 max-w-xl text-muted">
        Pick the French. Eighty percent clears the round. Anything you miss waits in Review until you
        answer it correctly.
      </p>

      {round === null ? (
        <div className="mt-6 grid gap-3">
          <div className="rounded-xl border border-line bg-card p-5">
            <h2 className="text-2xl">A fresh round</h2>
            <p className="mt-2 text-sm text-muted">
              {focus
                ? `Only ${focus.infinitive}: present, past, and future.`
                : lesson
                  ? `Lesson ${lesson.id}, five verbs.`
                  : "All twenty-five verbs, eight questions."}
            </p>
            <Button className="mt-4" size="lg" onClick={() => start(false)}>
              Start
            </Button>
          </div>
          <div className="rounded-xl border border-line bg-card p-5">
            <h2 className="text-2xl">Review misses</h2>
            <p className="mt-2 text-sm text-muted">
              {hydrated ? `${misses.length} forms still shaky.` : "Progress loads on this device."}
            </p>
            <Button className="mt-4" variant="secondary" size="lg" onClick={() => start(true)} disabled={hydrated && misses.length === 0}>
              Review
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/practice" search={{ lesson: 0, verb: "", review: false }} className="text-sm font-medium text-accent">
              All verbs
            </Link>
            {lessons.map((item) => (
              <Link
                key={item.id}
                to="/practice"
                search={{ lesson: item.id, verb: "", review: false }}
                className="text-sm font-medium text-muted hover:text-ink"
              >
                Lesson {item.id}
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      {question && !finished ? (
        <div className="mt-6">
          <p className="text-sm tabular-nums text-muted">
            {index + 1} / {round.length}
          </p>
          <p className="mt-3 text-sm font-medium text-accent">{question.hint}</p>
          <h2 className="mt-1 font-display text-3xl text-ink">{question.prompt}</h2>
          <div className="mt-5">
            <ChoiceList
              choices={question.choices}
              picked={picked}
              answer={question.answer}
              onPick={(choice) => {
                if (picked !== null) return;
                setPicked(choice);
                const correct = choice === question.answer;
                if (correct) setCorrectCount((count) => count + 1);
                recordAnswer(question.verbId, question.key, correct);
              }}
            />
          </div>
          {picked !== null ? (
            <div className="mt-4 rounded-lg border border-line bg-card p-4">
              <p className="text-sm text-muted">{picked === question.answer ? "Yes." : "Not this time."}</p>
              <p className="mt-1 font-medium">{question.choices[question.answer]}</p>
              <p className="text-sm text-muted">{question.pron}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <ListenButton text={question.choices[question.answer] ?? ""} label="Hear it" />
                <Button
                  variant="secondary"
                  onClick={() => {
                    if (index + 1 >= (round?.length ?? 0)) {
                      finishRound();
                      setIndex(index + 1);
                      return;
                    }
                    setIndex(index + 1);
                    setPicked(null);
                  }}
                >
                  {index + 1 >= (round?.length ?? 0) ? "See the round" : "Next"}
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {finished ? (
        <Result correct={correctCount} total={round.length} onAgain={() => start(reviewing)} />
      ) : null}
    </div>
  );
}

function Result({
  correct,
  total,
  onAgain,
}: {
  correct: number;
  total: number;
  onAgain: () => void;
}) {
  const passed = total > 0 && correct / total >= 0.8;
  return (
    <div className="mt-6 rounded-xl border border-line bg-card p-5">
      <h2 className="text-3xl">{total === 0 ? "Nothing waiting." : passed ? "Round cleared." : "Not quite."}</h2>
      <p className="mt-2 text-muted">
        {total === 0
          ? "There are no missed forms to review. Take a fresh round first."
          : `${correct} of ${total} correct. ${passed ? "Eighty percent or better." : "Eighty percent clears it — try the misses again."}`}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button onClick={onAgain}>Another round</Button>
        <Button asChild variant="secondary">
          <Link to="/verbs">Back to verbs</Link>
        </Button>
      </div>
    </div>
  );
}
