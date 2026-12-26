import { c as verbsInLesson, o as verbById } from "./verbs-hlCZzqOY.mjs";
// node_modules/.nitro/vite/services/ssr/assets/quiz-BZee_6u9.js
function shuffle(items) {
	const next = [...items];
	for (let index = next.length - 1; index > 0; index -= 1) {
		const swap = Math.floor(Math.random() * (index + 1));
		const current = next[index];
		next[index] = next[swap];
		next[swap] = current;
	}
	return next;
}
function formsOf(list, only) {
	const forms = [];
	for (const verb of list) {
		for (const row of verb.present) {
			const key = `${verb.id}|${row.person}`;
			if (only && !only.has(key)) continue;
			forms.push({
				key,
				verbId: verb.id,
				prompt: row.english,
				hint: verb.infinitive,
				answer: row.french,
				pron: row.pronunciation
			});
		}
		const extras = [{
			tag: "past",
			row: verb.past
		}, {
			tag: "future",
			row: verb.future
		}];
		for (const extra of extras) {
			const key = `${verb.id}|${extra.tag}`;
			if (only && !only.has(key)) continue;
			forms.push({
				key,
				verbId: verb.id,
				prompt: extra.row.english,
				hint: verb.infinitive,
				answer: extra.row.french,
				pron: extra.row.pronunciation
			});
		}
	}
	return forms;
}
function sourceVerbs(lesson, verbId) {
	if (verbId && verbById.has(verbId)) {
		const verb = verbById.get(verbId);
		return verb ? [verb] : [];
	}
	if (lesson) return verbsInLesson(lesson);
	return [...verbById.values()];
}
function buildVerbQuestions(source, bank, only, count = 8) {
	const prompts = shuffle(formsOf(source, only ? new Set(only) : null));
	const answers = formsOf(bank, null).map((form) => form.answer);
	const questions = [];
	for (const form of prompts) {
		const distractors = shuffle([...new Set(answers.filter((answer) => answer.toLowerCase() !== form.answer.toLowerCase()))]).slice(0, 3);
		if (distractors.length < 3) continue;
		const choices = shuffle([form.answer, ...distractors]);
		questions.push({
			key: form.key,
			verbId: form.verbId,
			prompt: form.prompt,
			hint: form.hint,
			choices,
			answer: choices.indexOf(form.answer),
			pron: form.pron
		});
		if (questions.length >= count) break;
	}
	return questions;
}
function buildPhraseQuestions(items, count = 8) {
	const prompts = shuffle(items);
	const questions = [];
	for (const item of prompts) {
		const distractors = shuffle(items.filter((other) => other.id !== item.id)).slice(0, 3).map((other) => other.fr);
		if (distractors.length < 3) continue;
		const choices = shuffle([item.fr, ...distractors]);
		questions.push({
			key: item.id,
			verbId: item.id,
			prompt: item.en,
			hint: "Everyday phrase",
			choices,
			answer: choices.indexOf(item.fr),
			pron: item.pron
		});
		if (questions.length >= count) break;
	}
	return questions;
}
export { buildVerbQuestions as n, sourceVerbs as r, buildPhraseQuestions as t };
