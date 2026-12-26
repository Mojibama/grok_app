import { o as cn } from "./router-B3egi6U0.mjs";
import { Gt as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/choices-BiXotyJv.js
var import_jsx_runtime = require_jsx_runtime();
function ChoiceList({ choices, picked, answer, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-2",
		children: choices.map((choice, index) => {
			const revealed = picked !== null;
			const isAnswer = index === answer;
			const isPick = index === picked;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: revealed,
				onClick: () => onPick(index),
				className: cn("min-h-12 rounded-md border px-4 py-3 text-left text-base transition-[background-color,border-color,transform] duration-[var(--motion-quick)] ease-[var(--ease-out)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-default", !revealed && "border-line bg-card hover:bg-paper-deep", revealed && isAnswer && "border-ok bg-ok-soft text-ok", revealed && isPick && !isAnswer && "border-danger bg-danger-soft text-danger", revealed && !isAnswer && !isPick && "border-line bg-card text-muted"),
				children: choice
			}, choice);
		})
	});
}
export { ChoiceList as t };
