import { r as __toESM } from "../_runtime.mjs";
import { Gt as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as expressions } from "./expressions-Ck_cNxvE.mjs";
import { c as verbsInLesson, i as lessons, n as lessonBlurb, s as verbs } from "./verbs-hlCZzqOY.mjs";
import { t as Button } from "./button-hgr_JWpz.mjs";
import { c as useProgress, s as useHydrated } from "./router-B3egi6U0.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-CJGJwugg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const hydrated = useHydrated();
	const mastery = useProgress((state) => state.mastery);
	const misses = useProgress((state) => state.misses);
	const knownPhrases = useProgress((state) => state.knownPhrases);
	const doneTalks = useProgress((state) => state.doneTalks);
	const streak = useProgress((state) => state.streak);
	const rounds = useProgress((state) => state.rounds);
	const reset = useProgress((state) => state.reset);
	const [query, setQuery] = (0, import_react.useState)("");
	const [confirmReset, setConfirmReset] = (0, import_react.useState)(false);
	const knownCount = Object.values(knownPhrases).filter(Boolean).length;
	const talkCount = Object.values(doneTalks).filter(Boolean).length;
	const steadyVerbs = Object.values(mastery).filter((value) => value >= 3).length;
	const continueLesson = lessons.find((lesson) => verbsInLesson(lesson.id).some((verb) => (mastery[verb.id] ?? 0) < 3)) ?? lessons[0];
	const needle = query.trim().toLowerCase();
	const verbHits = (0, import_react.useMemo)(() => {
		if (!needle) return [];
		return verbs.filter((verb) => `${verb.infinitive} ${verb.meaning}`.toLowerCase().includes(needle)).slice(0, 6);
	}, [needle]);
	const phraseHits = (0, import_react.useMemo)(() => {
		if (!needle) return [];
		return expressions.filter((item) => `${item.fr} ${item.en}`.toLowerCase().includes(needle)).slice(0, 6);
	}, [needle]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-accent",
			children: "A studio for the first month"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 max-w-xl text-4xl text-ink md:text-5xl",
			children: "French, starting with the verbs you actually need."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 max-w-xl text-muted",
			children: "Twenty-five essential verbs, one hundred everyday phrases, six short conversations, and the grammar that holds them together. No account. Your progress stays on this device."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex flex-wrap gap-3",
			children: [continueLesson ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/verbs",
					children: steadyVerbs ? `Continue · ${continueLesson.title}` : "Start with the essentials"
				})
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "secondary",
				size: "lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/practice",
					children: "Open a drill"
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "mt-8 grid grid-cols-3 overflow-hidden rounded-xl border border-line bg-card shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Day streak",
					value: hydrated ? String(streak) : "–"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Verbs steady",
					value: hydrated ? `${steadyVerbs}/25` : "–"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Phrases kept",
					value: hydrated ? `${knownCount}/100` : "–"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "mt-8 block",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "Search verbs and phrases"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "Search a verb or a phrase",
				className: "h-12 w-full rounded-md border border-line bg-card px-4 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
			})]
		}),
		needle ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ResultGroup, {
				title: "Verbs",
				children: [verbHits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "No verbs match."
				}) : null, verbHits.map((verb) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/verbs/$verbId",
					params: { verbId: verb.id },
					className: "flex items-baseline justify-between gap-3 rounded-md px-1 py-2 hover:bg-paper-deep",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xl",
						children: verb.infinitive
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: verb.meaning
					})]
				}, verb.id))]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ResultGroup, {
				title: "Phrases",
				children: [phraseHits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "No phrases match."
				}) : null, phraseHits.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/phrases",
					search: {
						theme: item.theme,
						q: item.fr
					},
					className: "block rounded-md px-1 py-2 hover:bg-paper-deep",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block",
						children: item.fr
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: item.en
					})]
				}, item.id))]
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 grid gap-3 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Path, {
					kicker: "01",
					title: "Verbs",
					body: lessonBlurb[1] ?? "",
					href: "/verbs",
					meta: "5 short lessons"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Path, {
					kicker: "02",
					title: "Drill",
					body: "Eight questions. Miss one, and it comes back until you get it.",
					href: "/practice",
					meta: hydrated && misses.length ? `${misses.length} to review` : `${rounds} rounds so far`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Path, {
					kicker: "03",
					title: "Phrases",
					body: "Greetings, shops, directions, small talk — with a way to say them.",
					href: "/phrases",
					meta: "10 themes"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Path, {
					kicker: "04",
					title: "Conversations",
					body: "Café, bakery, station, hotel, a first hello, the market.",
					href: "/talk",
					meta: hydrated ? `${talkCount}/6 finished` : "6 scenes"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Path, {
					kicker: "05",
					title: "Grammar",
					body: "Pronouns, articles, negation, questions, and the -er pattern.",
					href: "/grammar",
					meta: "7 tables"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-10 flex items-center justify-between gap-3 border-t border-line pt-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs leading-5 text-muted md:hidden",
				children: "Verbs and phrases adapted from Learn French for Beginners by Avtar Singh, CC BY-SA 4.0."
			}), confirmReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					onClick: () => {
						reset();
						setConfirmReset(false);
					},
					children: "Confirm reset"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => setConfirmReset(false),
					children: "Cancel"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "quiet",
				onClick: () => setConfirmReset(true),
				children: "Reset progress"
			})]
		})
	] });
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-l border-line px-3 py-4 first:border-l-0 sm:px-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-1 font-display text-2xl tabular-nums text-ink",
			children: value
		})]
	});
}
function ResultGroup({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-sm font-medium text-muted",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-2",
		children
	})] });
}
function Path({ kicker, title, body, href, meta }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: href,
		className: "flex flex-col rounded-xl border border-line bg-card p-5 shadow-card transition-colors duration-[var(--motion-quick)] hover:bg-paper-deep",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs font-medium text-accent",
				children: kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-2 font-display text-2xl text-ink",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-2 flex-1 text-sm leading-6 text-muted",
				children: body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-4 text-sm font-medium text-ink",
				children: meta
			})
		]
	});
}
export { Home as component };
