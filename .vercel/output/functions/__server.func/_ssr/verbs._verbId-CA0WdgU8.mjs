import { Gt as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as ArrowLeft } from "../_libs/lucide-react.mjs";
import { o as verbById, r as lessonById } from "./verbs-hlCZzqOY.mjs";
import { t as ListenButton } from "./listen-DAWnOIIi.mjs";
import { t as MasteryDots } from "./mastery-BOMnt5m9.mjs";
import { t as Button } from "./button-hgr_JWpz.mjs";
import { c as useProgress, n as Route, s as useHydrated } from "./router-B3egi6U0.mjs";
import { t as speak } from "./speech-C-DIeJz4.mjs";
// node_modules/.nitro/vite/services/ssr/assets/verbs._verbId-CA0WdgU8.js
var import_jsx_runtime = require_jsx_runtime();
function VerbPage() {
	const { verbId } = Route.useParams();
	const verb = verbById.get(verbId);
	const hydrated = useHydrated();
	const mastery = useProgress((state) => state.mastery);
	if (!verb) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "text-3xl",
		children: "That verb isn’t in this studio."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		asChild: true,
		className: "mt-4",
		variant: "secondary",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/verbs",
			children: "Back to verbs"
		})
	})] });
	const lesson = lessonById(verb.lesson);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/verbs",
			className: "inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
				className: "size-4",
				"aria-hidden": "true"
			}), lesson ? `Lesson ${lesson.id} · ${lesson.title}` : "Verbs"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-5xl text-ink",
				children: verb.infinitive
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-lg text-muted",
				children: [
					verb.meaning,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "px-2 text-line",
						children: "/"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: verb.pronunciation })
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MasteryDots, { value: hydrated ? mastery[verb.id] ?? 0 : 0 })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListenButton, {
				text: verb.infinitive,
				label: "Hear the infinitive"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "secondary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/practice",
					search: {
						lesson: verb.lesson,
						verb: verb.id,
						review: false
					},
					children: "Drill this verb"
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-muted",
			children: verb.regularEr ? "Regular -er verb" : "Irregular — learn this one on its own."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 overflow-hidden rounded-xl border border-line bg-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-left text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("caption", {
						className: "sr-only",
						children: ["Present tense of ", verb.infinitive]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "border-b border-line text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-medium",
								children: "Present"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-medium",
								children: "Sounds like"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 font-medium",
								children: "English"
							})
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: verb.present.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-line last:border-b-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-left font-medium hover:text-accent",
									onClick: () => speak(row.french),
									children: row.french
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3 text-muted",
								children: row.pronunciation
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3 text-muted",
								children: row.english
							})
						]
					}, row.person)) })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 grid gap-3 sm:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TenseCard, {
				label: "Past · I",
				row: verb.past
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TenseCard, {
				label: "Future · I",
				row: verb.future
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: "mt-3 rounded-xl border border-line bg-card p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
					className: "text-xs font-medium text-accent",
					children: "A sentence to keep"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
					className: "mt-2 font-display text-2xl text-ink",
					children: verb.sentence.french
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: verb.sentence.pronunciation
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm",
					children: verb.sentence.english
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListenButton, {
					className: "mt-4",
					text: verb.sentence.french,
					label: "Hear the sentence"
				})
			]
		}),
		verb.tips.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 grid gap-2 text-sm text-muted",
			children: verb.tips.map((tip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "rounded-lg border border-line bg-accent-soft px-4 py-3 text-ink",
				children: tip
			}, tip))
		}) : null
	] });
}
function TenseCard({ label, row }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-line bg-card p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium text-accent",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-display text-2xl",
				children: row.french
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: row.pronunciation
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm",
				children: row.english
			})
		]
	});
}
export { VerbPage as component };
