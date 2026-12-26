import { Gt as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as pronunciationKey, c as verbsInLesson, i as lessons, n as lessonBlurb } from "./verbs-hlCZzqOY.mjs";
import { t as MasteryDots } from "./mastery-BOMnt5m9.mjs";
import { n as buttonVariants } from "./button-hgr_JWpz.mjs";
import { c as useProgress, s as useHydrated } from "./router-B3egi6U0.mjs";
// node_modules/.nitro/vite/services/ssr/assets/verbs-DA_vQzR3.js
var import_jsx_runtime = require_jsx_runtime();
function VerbsPage() {
	const hydrated = useHydrated();
	const mastery = useProgress((state) => state.mastery);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-accent",
			children: "Lessons 1–5"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 text-4xl text-ink",
			children: "Twenty-five verbs"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-xl text-muted",
			children: "Present tense, plus the “I” form of the past and the future, and one sentence you can steal. Three dots means the verb has held up in drills."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
			className: "mt-6 rounded-lg border border-line bg-card p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
				className: "cursor-pointer text-sm font-medium",
				children: "How to read the pronunciation"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 grid gap-2 text-sm text-muted",
				children: pronunciationKey.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium text-ink",
					children: row.mark
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [" — ", row.soundsLike] })] }, row.mark))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 grid gap-8",
			children: lessons.map((lesson) => {
				const list = verbsInLesson(lesson.id);
				const steady = list.filter((verb) => (mastery[verb.id] ?? 0) >= 3).length;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-medium text-accent",
								children: ["Lesson ", lesson.id]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 text-2xl text-ink",
								children: lesson.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 max-w-xl text-sm text-muted",
								children: lessonBlurb[lesson.id]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/practice",
							search: {
								lesson: lesson.id,
								verb: "",
								review: false
							},
							className: buttonVariants({ variant: "secondary" }),
							children: "Drill this lesson"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs tabular-nums text-muted",
						children: hydrated ? `${steady}/${list.length} steady` : "Progress loads on this device"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 grid gap-2",
						children: list.map((verb) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/verbs/$verbId",
							params: { verbId: verb.id },
							className: "flex items-center justify-between gap-3 rounded-lg border border-line bg-card px-4 py-3 transition-colors duration-[var(--motion-quick)] hover:bg-paper-deep",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-xl",
								children: verb.infinitive
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 block text-sm text-muted",
								children: verb.meaning
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden text-sm text-muted sm:inline",
									children: verb.pronunciation
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MasteryDots, { value: hydrated ? mastery[verb.id] ?? 0 : 0 })]
							})]
						}) }, verb.id))
					})
				] }, lesson.id);
			})
		})
	] });
}
export { VerbsPage as component };
