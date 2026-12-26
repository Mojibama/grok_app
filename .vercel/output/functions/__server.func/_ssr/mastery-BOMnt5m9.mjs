import { Gt as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/mastery-BOMnt5m9.js
var import_jsx_runtime = require_jsx_runtime();
function MasteryDots({ value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center gap-1",
		"aria-label": `${value} of 3 steady`,
		children: [
			0,
			1,
			2
		].map((index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: index < value ? "size-1.5 rounded-full bg-accent" : "size-1.5 rounded-full bg-line" }, index))
	});
}
export { MasteryDots as t };
