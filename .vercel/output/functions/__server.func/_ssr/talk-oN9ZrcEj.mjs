import { Gt as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as dialogues } from "./dialogues-DqadSWng.mjs";
import { c as useProgress, s as useHydrated } from "./router-B3egi6U0.mjs";
// node_modules/.nitro/vite/services/ssr/assets/talk-oN9ZrcEj.js
var import_jsx_runtime = require_jsx_runtime();
function TalkPage() {
	const hydrated = useHydrated();
	const doneTalks = useProgress((state) => state.doneTalks);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-accent",
			children: "Listen, then check"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 text-4xl text-ink",
			children: "Six short conversations"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-xl text-muted",
			children: "Read them with the English on, play each line, then answer one question. Grammar tables live one step away if a word stalls you."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/grammar",
			className: "mt-3 inline-block text-sm font-medium text-accent",
			children: "Open grammar tables"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-6 grid gap-3",
			children: dialogues.map((dialogue, index) => {
				const done = hydrated && doneTalks[dialogue.id];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/talk/$dialogueId",
					params: { dialogueId: dialogue.id },
					className: "block rounded-xl border border-line bg-card p-5 transition-colors duration-[var(--motion-quick)] hover:bg-paper-deep",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-medium text-accent",
								children: [
									String(index + 1).padStart(2, "0"),
									" · ",
									dialogue.place
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: done ? "Done" : dialogue.level
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-2xl",
							children: dialogue.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: dialogue.blurb
						})
					]
				}) }, dialogue.id);
			})
		})
	] });
}
export { TalkPage as component };
