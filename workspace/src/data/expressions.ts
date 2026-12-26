import raw from "./expressions.json";

export type Example = {
  fr: string;
  pron: string;
  en: string;
};

export type Expression = {
  id: string;
  theme: string;
  fr: string;
  pron: string;
  en: string;
  register: string;
  example: Example;
  literal: string;
  note: string;
  cue: string;
};

export type Theme = {
  id: string;
  number: number;
  title: string;
  summary: string;
  intro: string;
};

export const themes: Theme[] = raw.themes;
export const expressions: Expression[] = raw.expressions;

export function expressionsInTheme(themeId: string) {
  if (themeId === "all") return expressions;
  return expressions.filter((item) => item.theme === themeId);
}
