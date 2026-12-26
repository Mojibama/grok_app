import raw from "./verbs.json";

export type Conjugation = {
  french: string;
  pronunciation: string;
  english: string;
};

export type PresentForm = Conjugation & {
  person: string;
  pronoun: string;
};

export type Verb = {
  id: string;
  number: number;
  infinitive: string;
  meaning: string;
  pronunciation: string;
  lesson: number;
  regularEr: boolean;
  present: PresentForm[];
  past: Conjugation;
  future: Conjugation;
  sentence: Conjugation;
  tips: string[];
};

export type Lesson = {
  id: number;
  title: string;
  verbIds: string[];
};

function decode(value: string) {
  return value
    .replace(/"/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">");
}

export const lessons: Lesson[] = raw.lessons;
export const grammarNotes: string[] = raw.notes.map(decode);

export const verbs: Verb[] = raw.verbs.map((verb) => ({
  ...verb,
  tips: verb.tips.map(decode),
}));

export const verbById = new Map(verbs.map((verb) => [verb.id, verb]));

export const lessonBlurb: Record<number, string> = {
  1: "être, avoir, aller, faire, dire — the verbs almost every sentence leans on.",
  2: "One pattern, five verbs. Learn the -er endings once and you can use all of them.",
  3: "Things people do all day: spend time, think, ask, see, believe.",
  4: "Can, want, must, and the two ways French says “to know”.",
  5: "Coming, leaving, taking, understanding, putting — movement and handling.",
};

export function lessonById(id: number) {
  return lessons.find((lesson) => lesson.id === id);
}

export function verbsInLesson(id: number) {
  const lesson = lessonById(id);
  if (!lesson) return verbs;
  return lesson.verbIds
    .map((verbId) => verbById.get(verbId))
    .filter((verb): verb is Verb => Boolean(verb));
}

export const pronunciationKey: { mark: string; soundsLike: string }[] = [
  { mark: "zh", soundsLike: "the s in measure (French j)" },
  { mark: "uh", soundsLike: "the a in about" },
  { mark: "ew", soundsLike: "French u: say ee with rounded lips" },
  { mark: "N", soundsLike: "a nasal vowel — hum it, don’t say a hard n" },
  { mark: "ahN", soundsLike: "nasal an / en, as in France" },
  { mark: "ohN", soundsLike: "nasal on, as in bon" },
  { mark: "aN", soundsLike: "nasal in / ain, as in vin" },
  { mark: "r", soundsLike: "the French r, at the back of the throat" },
];
