import { r as __toESM } from "../_runtime.mjs";
import { Gt as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as dialogueById } from "./dialogues-DqadSWng.mjs";
import { t as ChoiceList } from "./choices-BiXotyJv.mjs";
import { t as ListenButton } from "./listen-DAWnOIIi.mjs";
import { t as Button } from "./button-hgr_JWpz.mjs";
import { c as useProgress, o as cn, r as Route$1 } from "./router-B3egi6U0.mjs";
import { n as speakSequence, t as speak } from "./speech-C-DIeJz4.mjs";
// node_modules/.nitro/vite/services/ssr/assets/talk._dialogueId-CXVkc1F1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DialoguePage() {
	const { dialogueId } = Route$1.useParams();
	const dialogue = dialogueById.get(dialogueId);
	const completeTalk = useProgress((state) => state.completeTalk);
	const [hideEnglish, setHideEnglish] = (0, import_react.useState)(false);
	const [playing, setPlaying] = (0, import_react.useState)(-1);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const stopRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => stopRef.current?.();
	}, []);
	if (!dialogue) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "text-3xl",
		children: "That conversation isn’t here."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		asChild: true,
		className: "mt-4",
		variant: "secondary",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/talk",
			children: "Back to conversations"
		})
	})] });
	const correct = picked === dialogue.question.answer;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/talk",
			className: "inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
				className: "size-4",
				"aria-hidden": "true"
			}), "Conversations"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-sm font-medium text-accent",
			children: [
				dialogue.place,
				" · ",
				dialogue.level
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 text-4xl",
			children: dialogue.title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-muted",
			children: dialogue.blurb
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "secondary",
				onClick: () => {
					if (playing >= 0) {
						stopRef.current?.();
						stopRef.current = null;
						setPlaying(-1);
						return;
					}
					stopRef.current = speakSequence(dialogue.lines.map((line) => line.fr), setPlaying);
				},
				children: playing >= 0 ? "Stop" : "Play all"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => setHideEnglish((value) => !value),
				children: hideEnglish ? "Show English" : "Hide English"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-6 grid gap-3",
			children: dialogue.lines.map((line, index) => {
				const mine = line.speaker === "B";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: cn("flex", mine ? "justify-end" : "justify-start"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("max-w-[34rem] rounded-xl border px-4 py-3", playing === index ? "border-accent bg-accent-soft" : "border-line bg-card"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-muted",
								children: line.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-base",
								children: line.fr
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: line.pron
							}),
							hideEnglish ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm",
								children: line.en
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-2 text-sm font-medium text-accent",
								onClick: () => {
									stopRef.current?.();
									stopRef.current = null;
									setPlaying(-1);
									speak(line.fr);
								},
								children: "Hear this line"
							})
						]
					})
				}, `${line.fr}-${index}`);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8 rounded-xl border border-line bg-card p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "One question"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2",
					children: dialogue.question.prompt
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceList, {
						choices: dialogue.question.choices,
						picked,
						answer: dialogue.question.answer,
						onPick: (choice) => {
							setPicked(choice);
							if (choice === dialogue.question.answer) completeTalk(dialogue.id);
						}
					})
				}),
				picked !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: correct ? "That’s the one." : "Look back at the lines and try the idea again later."
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListenButton, {
				text: dialogue.lines.map((line) => line.fr).join(". "),
				label: "Hear it in one go"
			})
		})
	] });
}
export { DialoguePage as component };
