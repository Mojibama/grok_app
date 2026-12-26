import { t as Volume2 } from "../_libs/lucide-react.mjs";
import { o as cn } from "./router-B3egi6U0.mjs";
import { t as speak } from "./speech-C-DIeJz4.mjs";
import { Gt as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/listen-DAWnOIIi.js
var import_jsx_runtime = require_jsx_runtime();
function ListenButton({ text, label = "Listen", className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: cn("inline-flex h-11 items-center gap-2 rounded-sm border border-line bg-card px-3 text-sm font-medium text-ink transition-[background-color,transform] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:bg-paper-deep active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent", className),
		onClick: () => speak(text),
		"aria-label": `${label}: ${text}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {
			className: "size-4",
			"aria-hidden": "true"
		}), label]
	});
}
export { ListenButton as t };
