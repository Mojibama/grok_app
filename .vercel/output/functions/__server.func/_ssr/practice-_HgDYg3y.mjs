import { r as __toESM } from "../_runtime.mjs";
import { Gt as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as lessons, o as verbById } from "./verbs-hlCZzqOY.mjs";
import { t as ChoiceList } from "./choices-BiXotyJv.mjs";
import { t as ListenButton } from "./listen-DAWnOIIi.mjs";
import { t as Button } from "./button-hgr_JWpz.mjs";
import { n as buildVerbQuestions, r as sourceVerbs } from "./quiz-BZee_6u9.mjs";
import { c as useProgress, i as Route$4, s as useHydrated } from "./router-B3egi6U0.mjs";
// node_modules/.nitro/vite/services/ssr/assets/practice-_HgDYg3y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PracticePage() {
	const search = Route$4.useSearch();
	const lessonId = search.lesson ?? 0;
	const verbId = search.verb ?? "";
	const reviewMode = Boolean(search.review);
	const hydrated = useHydrated();
	const misses = useProgress((state) => state.misses);
	const recordAnswer = useProgress((state) => state.recordAnswer);
	const finishRound = useProgress((state) => state.finishRound);
	const [round, setRound] = (0, import_react.useState)(null);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [correctCount, setCorrectCount] = (0, import_react.useState)(0);
	const [reviewing, setReviewing] = (0, import_react.useState)(reviewMode);
	const focus = verbId ? verbById.get(verbId) : void 0;
	const lesson = lessons.find((item) => item.id === lessonId);
	const title = reviewMode ? "Review misses" : focus ? focus.infinitive : lesson ? lesson.title : "Mixed drill";
	function start(review) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-accent",
			children: "Drill"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 text-4xl text-ink",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-xl text-muted",
			children: "Pick the French. Eighty percent clears the round. Anything you miss waits in Review until you answer it correctly."
		}),
		round === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-line bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl",
							children: "A fresh round"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: focus ? `Only ${focus.infinitive}: present, past, and future.` : lesson ? `Lesson ${lesson.id}, five verbs.` : "All twenty-five verbs, eight questions."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-4",
							size: "lg",
							onClick: () => start(false),
							children: "Start"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-line bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl",
							children: "Review misses"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: hydrated ? `${misses.length} forms still shaky.` : "Progress loads on this device."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-4",
							variant: "secondary",
							size: "lg",
							onClick: () => start(true),
							disabled: hydrated && misses.length === 0,
							children: "Review"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/practice",
						search: {
							lesson: 0,
							verb: "",
							review: false
						},
						className: "text-sm font-medium text-accent",
						children: "All verbs"
					}), lessons.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/practice",
						search: {
							lesson: item.id,
							verb: "",
							review: false
						},
						className: "text-sm font-medium text-muted hover:text-ink",
						children: ["Lesson ", item.id]
					}, item.id))]
				})
			]
		}) : null,
		question && !finished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm tabular-nums text-muted",
					children: [
						index + 1,
						" / ",
						round.length
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm font-medium text-accent",
					children: question.hint
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-3xl text-ink",
					children: question.prompt
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceList, {
						choices: question.choices,
						picked,
						answer: question.answer,
						onPick: (choice) => {
							if (picked !== null) return;
							setPicked(choice);
							const correct = choice === question.answer;
							if (correct) setCorrectCount((count) => count + 1);
							recordAnswer(question.verbId, question.key, correct);
						}
					})
				}),
				picked !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 rounded-lg border border-line bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: picked === question.answer ? "Yes." : "Not this time."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-medium",
							children: question.choices[question.answer]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: question.pron
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListenButton, {
								text: question.choices[question.answer] ?? "",
								label: "Hear it"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								onClick: () => {
									if (index + 1 >= (round?.length ?? 0)) {
										finishRound();
										setIndex(index + 1);
										return;
									}
									setIndex(index + 1);
									setPicked(null);
								},
								children: index + 1 >= (round?.length ?? 0) ? "See the round" : "Next"
							})]
						})
					]
				}) : null
			]
		}) : null,
		finished ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Result, {
			correct: correctCount,
			total: round.length,
			onAgain: () => start(reviewing)
		}) : null
	] });
}
function Result({ correct, total, onAgain }) {
	const passed = total > 0 && correct / total >= .8;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 rounded-xl border border-line bg-card p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-3xl",
				children: total === 0 ? "Nothing waiting." : passed ? "Round cleared." : "Not quite."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: total === 0 ? "There are no missed forms to review. Take a fresh round first." : `${correct} of ${total} correct. ${passed ? "Eighty percent or better." : "Eighty percent clears it — try the misses again."}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onAgain,
					children: "Another round"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/verbs",
						children: "Back to verbs"
					})
				})]
			})
		]
	});
}
export { PracticePage as component };
