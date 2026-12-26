import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as expressionsInTheme, r as themes } from "./expressions-Ck_cNxvE.mjs";
import { t as ChoiceList } from "./choices-BiXotyJv.mjs";
import { t as ListenButton } from "./listen-DAWnOIIi.mjs";
import { t as Button } from "./button-hgr_JWpz.mjs";
import { a as Route$5, c as useProgress, o as cn, s as useHydrated } from "./router-B3egi6U0.mjs";
import { t as buildPhraseQuestions } from "./quiz-BZee_6u9.mjs";
import { Gt as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/phrases-BjUFKu4b.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PhrasesPage() {
	const initial = Route$5.useSearch();
	const hydrated = useHydrated();
	const knownPhrases = useProgress((state) => state.knownPhrases);
	const togglePhrase = useProgress((state) => state.togglePhrase);
	const [theme, setTheme] = (0, import_react.useState)(initial.theme || "greetings");
	const [query, setQuery] = (0, import_react.useState)(initial.q || "");
	const [open, setOpen] = (0, import_react.useState)({});
	const [round, setRound] = (0, import_react.useState)(null);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [correctCount, setCorrectCount] = (0, import_react.useState)(0);
	const filtered = (0, import_react.useMemo)(() => {
		const needle = query.trim().toLowerCase();
		return expressionsInTheme(theme).filter((item) => {
			if (!needle) return true;
			return `${item.fr} ${item.en} ${item.cue}`.toLowerCase().includes(needle);
		});
	}, [theme, query]);
	const question = round?.[index];
	const finished = round !== null && index >= round.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-accent",
			children: "Everyday French"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 text-4xl text-ink",
			children: "One hundred phrases"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-xl text-muted",
			children: "What people actually say in a shop, on the street, and at the start of a conversation. Mark the ones you want to keep."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5 flex gap-2 overflow-x-auto pb-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				active: theme === "all",
				onClick: () => setTheme("all"),
				children: "All"
			}), themes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				active: theme === item.id,
				onClick: () => setTheme(item.id),
				children: item.title
			}, item.id))]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-3 sm:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "Filter this list",
				className: "h-12 w-full rounded-md border border-line bg-card px-4 text-base placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "secondary",
				className: "shrink-0",
				onClick: () => {
					const questions = buildPhraseQuestions(filtered, 8);
					setRound(questions);
					setIndex(0);
					setPicked(null);
					setCorrectCount(0);
				},
				disabled: filtered.length < 4,
				children: "Quiz these"
			})]
		}),
		round && !finished && question ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 rounded-xl border border-line bg-card p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm tabular-nums text-muted",
						children: [
							index + 1,
							" / ",
							round.length
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-sm font-medium text-muted",
						onClick: () => setRound(null),
						children: "Close quiz"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-3xl",
					children: question.prompt
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceList, {
						choices: question.choices,
						picked,
						answer: question.answer,
						onPick: (choice) => {
							if (picked !== null) return;
							setPicked(choice);
							if (choice === question.answer) setCorrectCount((count) => count + 1);
						}
					})
				}),
				picked !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: question.pron
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListenButton, { text: question.choices[question.answer] ?? "" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							onClick: () => {
								setIndex(index + 1);
								setPicked(null);
							},
							children: index + 1 >= round.length ? "Score" : "Next"
						})]
					})]
				}) : null
			]
		}) : null,
		finished && round ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 rounded-xl border border-line bg-accent-soft p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-2xl",
				children: [
					correctCount,
					" of ",
					round.length
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-3",
				variant: "secondary",
				onClick: () => setRound(null),
				children: "Back to the list"
			})]
		}) : null,
		round ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-6 grid gap-3",
			children: filtered.map((item) => {
				const shown = open[item.id];
				const known = hydrated && knownPhrases[item.id];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl border border-line bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium capitalize text-muted",
									children: item.register
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-1 font-display text-2xl",
									children: item.fr
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted",
									children: item.pron
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListenButton, {
								text: item.fr.includes("…") ? item.example.fr : item.fr,
								label: "Hear"
							})]
						}),
						shown ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.en }),
								item.literal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-muted",
									children: ["Literally: ", item.literal]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-medium",
									children: item.example.fr
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted",
									children: item.example.en
								}),
								item.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-muted",
									children: item.note
								}) : null
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: item.cue || "Tap to see the meaning."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								onClick: () => setOpen((state) => ({
									...state,
									[item.id]: !shown
								})),
								children: shown ? "Hide meaning" : "Show meaning"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: known ? "primary" : "ghost",
								onClick: () => togglePhrase(item.id),
								children: known ? "Kept" : "Keep this"
							})]
						})
					]
				}, item.id);
			})
		}),
		filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-sm text-muted",
			children: "Nothing matches that filter."
		}) : null
	] });
}
function Chip({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("h-10 shrink-0 rounded-full border px-3 text-sm font-medium transition-colors duration-[var(--motion-quick)]", active ? "border-accent bg-accent text-accent-fg" : "border-line bg-card text-ink hover:bg-paper-deep"),
		children
	});
}
export { PhrasesPage as component };
