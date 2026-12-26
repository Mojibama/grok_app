import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as grammarNotes } from "./verbs-hlCZzqOY.mjs";
import { t as speak } from "./speech-C-DIeJz4.mjs";
import { Gt as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/grammar-Cx_7I9Fu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var grammarTables = [
	{
		id: "pronouns",
		title: "Subject pronouns",
		intro: "These sit in front of the verb. on is extremely common in speech for “we”.",
		rows: [
			{
				fr: "je",
				en: "I",
				pron: "zhuh",
				note: "becomes j' before a vowel: j'aime"
			},
			{
				fr: "tu",
				en: "you (one person, informal)",
				pron: "tew"
			},
			{
				fr: "il",
				en: "he / it",
				pron: "eel"
			},
			{
				fr: "elle",
				en: "she / it",
				pron: "el"
			},
			{
				fr: "on",
				en: "one / we",
				pron: "ohN",
				note: "uses the il/elle verb form"
			},
			{
				fr: "nous",
				en: "we",
				pron: "noo"
			},
			{
				fr: "vous",
				en: "you (formal or plural)",
				pron: "voo"
			},
			{
				fr: "ils",
				en: "they (masculine or mixed)",
				pron: "eel"
			},
			{
				fr: "elles",
				en: "they (all feminine)",
				pron: "el"
			}
		]
	},
	{
		id: "articles",
		title: "Articles",
		intro: "Every French noun has a gender. The article tells you which.",
		rows: [
			{
				fr: "le café",
				en: "the coffee (masculine)",
				pron: "luh kah-fay"
			},
			{
				fr: "la table",
				en: "the table (feminine)",
				pron: "lah tah-bluh"
			},
			{
				fr: "l'école",
				en: "the school (before a vowel)",
				pron: "lay-kol"
			},
			{
				fr: "les amis",
				en: "the friends (plural)",
				pron: "lay zah-mee"
			},
			{
				fr: "un café",
				en: "a coffee",
				pron: "uhN kah-fay"
			},
			{
				fr: "une table",
				en: "a table",
				pron: "ewn tah-bluh"
			},
			{
				fr: "des amis",
				en: "some friends",
				pron: "day zah-mee"
			},
			{
				fr: "du pain",
				en: "some bread (masculine mass)",
				pron: "dew paN"
			},
			{
				fr: "de la soupe",
				en: "some soup",
				pron: "duh lah soop"
			},
			{
				fr: "de l'eau",
				en: "some water",
				pron: "duh loh"
			}
		]
	},
	{
		id: "negation",
		title: "Negation",
		intro: "Wrap the conjugated verb with ne … pas. ne becomes n' before a vowel.",
		rows: [
			{
				fr: "Je ne sais pas.",
				en: "I don't know.",
				pron: "zhuh nuh seh pah"
			},
			{
				fr: "Tu ne parles pas anglais ?",
				en: "You don't speak English?",
				pron: "tew nuh parl pah zahN-gleh"
			},
			{
				fr: "Je n'ai pas de frère.",
				en: "I don't have a brother.",
				pron: "zhuh nay pah duh frair",
				note: "un/du becomes de after a negation"
			},
			{
				fr: "Nous n'allons pas au marché.",
				en: "We aren't going to the market.",
				pron: "noo nah-lohN pah oh mar-shay"
			}
		]
	},
	{
		id: "questions",
		title: "Questions",
		intro: "Est-ce que turns a statement into a yes/no question. These words ask for a detail.",
		rows: [
			{
				fr: "Est-ce que… ?",
				en: "yes/no question",
				pron: "es-kuh",
				note: "Est-ce que tu viens ?"
			},
			{
				fr: "où",
				en: "where",
				pron: "oo"
			},
			{
				fr: "quand",
				en: "when",
				pron: "kahN"
			},
			{
				fr: "pourquoi",
				en: "why",
				pron: "poor-kwah"
			},
			{
				fr: "comment",
				en: "how",
				pron: "koh-mahN"
			},
			{
				fr: "combien",
				en: "how much / how many",
				pron: "kohN-byaN"
			},
			{
				fr: "qui",
				en: "who",
				pron: "kee"
			},
			{
				fr: "que / qu'est-ce que",
				en: "what",
				pron: "kuh / kes-kuh"
			},
			{
				fr: "quel, quelle",
				en: "which",
				pron: "kel"
			}
		]
	},
	{
		id: "endings",
		title: "Present endings for -er verbs",
		intro: "parler, aimer, donner, trouver, passer, penser, demander, and manger share this pattern. je, tu, il, and ils sound the same.",
		rows: [
			{
				fr: "je parle",
				en: "I speak",
				pron: "zhuh parl"
			},
			{
				fr: "tu parles",
				en: "you speak",
				pron: "tew parl"
			},
			{
				fr: "il / elle parle",
				en: "he / she speaks",
				pron: "eel / el parl"
			},
			{
				fr: "nous parlons",
				en: "we speak",
				pron: "noo par-lohN"
			},
			{
				fr: "vous parlez",
				en: "you speak",
				pron: "voo par-lay"
			},
			{
				fr: "ils / elles parlent",
				en: "they speak",
				pron: "eel / el parl"
			}
		]
	},
	{
		id: "near",
		title: "Going to & just did",
		intro: "Two patterns you can use before you learn the full past and future.",
		rows: [
			{
				fr: "Je vais manger.",
				en: "I'm going to eat.",
				pron: "zhuh veh mahN-zhay",
				note: "aller + infinitive"
			},
			{
				fr: "Nous allons partir.",
				en: "We are going to leave.",
				pron: "noo zah-lohN par-teer"
			},
			{
				fr: "Je viens de manger.",
				en: "I just ate.",
				pron: "zhuh vyaN duh mahN-zhay",
				note: "venir de + infinitive"
			},
			{
				fr: "Elle vient d'arriver.",
				en: "She has just arrived.",
				pron: "el vyaN dah-ree-vay"
			}
		]
	},
	{
		id: "little",
		title: "Little words",
		intro: "Glue for real sentences. Worth memorising as a set.",
		rows: [
			{
				fr: "oui / non",
				en: "yes / no",
				pron: "wee / nohN"
			},
			{
				fr: "et / mais / ou",
				en: "and / but / or",
				pron: "ay / meh / oo"
			},
			{
				fr: "très / un peu / beaucoup",
				en: "very / a little / a lot",
				pron: "treh / uhN puh / boh-koo"
			},
			{
				fr: "ici / là",
				en: "here / there",
				pron: "ee-see / lah"
			},
			{
				fr: "maintenant",
				en: "now",
				pron: "maN-tuh-nahN"
			},
			{
				fr: "aujourd'hui / demain / hier",
				en: "today / tomorrow / yesterday",
				pron: "oh-zhoor-dwee / duh-maN / yair"
			}
		]
	}
];
function GrammarPage() {
	const [query, setQuery] = (0, import_react.useState)("");
	const needle = query.trim().toLowerCase();
	const tables = (0, import_react.useMemo)(() => {
		if (!needle) return grammarTables;
		return grammarTables.map((table) => ({
			...table,
			rows: table.rows.filter((row) => `${table.title} ${row.fr} ${row.en} ${row.note ?? ""}`.toLowerCase().includes(needle))
		})).filter((table) => table.rows.length > 0);
	}, [needle]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-accent",
			children: "Reference"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 text-4xl text-ink",
			children: "Grammar, kept short"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-xl text-muted",
			children: "The tables you need before the finer points. Tap a French line to hear it."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value: query,
			onChange: (event) => setQuery(event.target.value),
			placeholder: "Search a word or a table",
			className: "mt-5 h-12 w-full rounded-md border border-line bg-card px-4 text-base placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 grid gap-6",
			children: tables.map((table) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl border border-line bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: table.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: table.intro
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 divide-y divide-line",
						children: table.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex w-full flex-col gap-1 py-3 text-left hover:text-accent",
							onClick: () => speak(row.fr),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: row.fr
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm text-muted",
									children: [row.en, row.pron ? ` · ${row.pron}` : ""]
								}),
								row.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted",
									children: row.note
								}) : null
							]
						}) }, `${table.id}-${row.fr}`))
					})
				]
			}, table.id))
		}),
		needle ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-6 rounded-xl border border-line bg-card p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl",
				children: "Notes from the verb lessons"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 grid gap-3 text-sm leading-6 text-muted",
				children: grammarNotes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: note }, note))
			})]
		})
	] });
}
export { GrammarPage as component };
