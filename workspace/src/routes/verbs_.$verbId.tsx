import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { lessonById, verbById } from "@/data/verbs";
import { ListenButton } from "@/components/listen";
import { MasteryDots } from "@/components/mastery";
import { Button } from "@/components/ui/button";
import { useHydrated, useProgress } from "@/lib/progress";
import { speak } from "@/lib/speech";

export const Route = createFileRoute("/verbs_/$verbId")({ component: VerbPage });

function VerbPage() {
  const { verbId } = Route.useParams();
  const verb = verbById.get(verbId);
  const hydrated = useHydrated();
  const mastery = useProgress((state) => state.mastery);

  if (!verb) {
    return (
      <div>
        <h1 className="text-3xl">That verb isn’t in this studio.</h1>
        <Button asChild className="mt-4" variant="secondary">
          <Link to="/verbs">Back to verbs</Link>
        </Button>
      </div>
    );
  }

  const lesson = lessonById(verb.lesson);

  return (
    <div>
      <Link to="/verbs" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden="true" />
        {lesson ? `Lesson ${lesson.id} · ${lesson.title}` : "Verbs"}
      </Link>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-5xl text-ink">{verb.infinitive}</h1>
          <p className="mt-2 text-lg text-muted">
            {verb.meaning}
            <span className="px-2 text-line">/</span>
            <span>{verb.pronunciation}</span>
          </p>
        </div>
        <MasteryDots value={hydrated ? (mastery[verb.id] ?? 0) : 0} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <ListenButton text={verb.infinitive} label="Hear the infinitive" />
        <Button asChild variant="secondary">
          <Link to="/practice" search={{ lesson: verb.lesson, verb: verb.id, review: false }}>
            Drill this verb
          </Link>
        </Button>
      </div>

      <p className="mt-4 text-sm text-muted">{verb.regularEr ? "Regular -er verb" : "Irregular — learn this one on its own."}</p>

      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-card">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Present tense of {verb.infinitive}</caption>
          <thead className="border-b border-line text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Present</th>
              <th className="px-4 py-3 font-medium">Sounds like</th>
              <th className="px-4 py-3 font-medium">English</th>
            </tr>
          </thead>
          <tbody>
            {verb.present.map((row) => (
              <tr key={row.person} className="border-b border-line last:border-b-0">
                <td className="px-4 py-3">
                  <button
                    type="button"
                    className="text-left font-medium hover:text-accent"
                    onClick={() => speak(row.french)}
                  >
                    {row.french}
                  </button>
                </td>
                <td className="px-4 py-3 text-muted">{row.pronunciation}</td>
                <td className="px-4 py-3 text-muted">{row.english}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <TenseCard label="Past · I" row={verb.past} />
        <TenseCard label="Future · I" row={verb.future} />
      </div>

      <figure className="mt-3 rounded-xl border border-line bg-card p-5">
        <figcaption className="text-xs font-medium text-accent">A sentence to keep</figcaption>
        <blockquote className="mt-2 font-display text-2xl text-ink">{verb.sentence.french}</blockquote>
        <p className="mt-2 text-sm text-muted">{verb.sentence.pronunciation}</p>
        <p className="mt-1 text-sm">{verb.sentence.english}</p>
        <ListenButton className="mt-4" text={verb.sentence.french} label="Hear the sentence" />
      </figure>

      {verb.tips.length ? (
        <ul className="mt-4 grid gap-2 text-sm text-muted">
          {verb.tips.map((tip) => (
            <li key={tip} className="rounded-lg border border-line bg-accent-soft px-4 py-3 text-ink">
              {tip}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function TenseCard({
  label,
  row,
}: {
  label: string;
  row: { french: string; pronunciation: string; english: string };
}) {
  return (
    <div className="rounded-xl border border-line bg-card p-5">
      <p className="text-xs font-medium text-accent">{label}</p>
      <p className="mt-2 font-display text-2xl">{row.french}</p>
      <p className="mt-1 text-sm text-muted">{row.pronunciation}</p>
      <p className="mt-1 text-sm">{row.english}</p>
    </div>
  );
}
