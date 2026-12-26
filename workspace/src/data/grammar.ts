export type GrammarRow = {
  fr: string;
  en: string;
  pron?: string;
  note?: string;
};

export type GrammarTable = {
  id: string;
  title: string;
  intro: string;
  rows: GrammarRow[];
};

export const grammarTables: GrammarTable[] = [
  {
    id: "pronouns",
    title: "Subject pronouns",
    intro: "These sit in front of the verb. on is extremely common in speech for “we”.",
    rows: [
      { fr: "je", en: "I", pron: "zhuh", note: "becomes j' before a vowel: j'aime" },
      { fr: "tu", en: "you (one person, informal)", pron: "tew" },
      { fr: "il", en: "he / it", pron: "eel" },
      { fr: "elle", en: "she / it", pron: "el" },
      { fr: "on", en: "one / we", pron: "ohN", note: "uses the il/elle verb form" },
      { fr: "nous", en: "we", pron: "noo" },
      { fr: "vous", en: "you (formal or plural)", pron: "voo" },
      { fr: "ils", en: "they (masculine or mixed)", pron: "eel" },
      { fr: "elles", en: "they (all feminine)", pron: "el" },
    ],
  },
  {
    id: "articles",
    title: "Articles",
    intro: "Every French noun has a gender. The article tells you which.",
    rows: [
      { fr: "le café", en: "the coffee (masculine)", pron: "luh kah-fay" },
      { fr: "la table", en: "the table (feminine)", pron: "lah tah-bluh" },
      { fr: "l'école", en: "the school (before a vowel)", pron: "lay-kol" },
      { fr: "les amis", en: "the friends (plural)", pron: "lay zah-mee" },
      { fr: "un café", en: "a coffee", pron: "uhN kah-fay" },
      { fr: "une table", en: "a table", pron: "ewn tah-bluh" },
      { fr: "des amis", en: "some friends", pron: "day zah-mee" },
      { fr: "du pain", en: "some bread (masculine mass)", pron: "dew paN" },
      { fr: "de la soupe", en: "some soup", pron: "duh lah soop" },
      { fr: "de l'eau", en: "some water", pron: "duh loh" },
    ],
  },
  {
    id: "negation",
    title: "Negation",
    intro: "Wrap the conjugated verb with ne … pas. ne becomes n' before a vowel.",
    rows: [
      { fr: "Je ne sais pas.", en: "I don't know.", pron: "zhuh nuh seh pah" },
      { fr: "Tu ne parles pas anglais ?", en: "You don't speak English?", pron: "tew nuh parl pah zahN-gleh" },
      { fr: "Je n'ai pas de frère.", en: "I don't have a brother.", pron: "zhuh nay pah duh frair", note: "un/du becomes de after a negation" },
      { fr: "Nous n'allons pas au marché.", en: "We aren't going to the market.", pron: "noo nah-lohN pah oh mar-shay" },
    ],
  },
  {
    id: "questions",
    title: "Questions",
    intro: "Est-ce que turns a statement into a yes/no question. These words ask for a detail.",
    rows: [
      { fr: "Est-ce que… ?", en: "yes/no question", pron: "es-kuh", note: "Est-ce que tu viens ?" },
      { fr: "où", en: "where", pron: "oo" },
      { fr: "quand", en: "when", pron: "kahN" },
      { fr: "pourquoi", en: "why", pron: "poor-kwah" },
      { fr: "comment", en: "how", pron: "koh-mahN" },
      { fr: "combien", en: "how much / how many", pron: "kohN-byaN" },
      { fr: "qui", en: "who", pron: "kee" },
      { fr: "que / qu'est-ce que", en: "what", pron: "kuh / kes-kuh" },
      { fr: "quel, quelle", en: "which", pron: "kel" },
    ],
  },
  {
    id: "endings",
    title: "Present endings for -er verbs",
    intro: "parler, aimer, donner, trouver, passer, penser, demander, and manger share this pattern. je, tu, il, and ils sound the same.",
    rows: [
      { fr: "je parle", en: "I speak", pron: "zhuh parl" },
      { fr: "tu parles", en: "you speak", pron: "tew parl" },
      { fr: "il / elle parle", en: "he / she speaks", pron: "eel / el parl" },
      { fr: "nous parlons", en: "we speak", pron: "noo par-lohN" },
      { fr: "vous parlez", en: "you speak", pron: "voo par-lay" },
      { fr: "ils / elles parlent", en: "they speak", pron: "eel / el parl" },
    ],
  },
  {
    id: "near",
    title: "Going to & just did",
    intro: "Two patterns you can use before you learn the full past and future.",
    rows: [
      { fr: "Je vais manger.", en: "I'm going to eat.", pron: "zhuh veh mahN-zhay", note: "aller + infinitive" },
      { fr: "Nous allons partir.", en: "We are going to leave.", pron: "noo zah-lohN par-teer" },
      { fr: "Je viens de manger.", en: "I just ate.", pron: "zhuh vyaN duh mahN-zhay", note: "venir de + infinitive" },
      { fr: "Elle vient d'arriver.", en: "She has just arrived.", pron: "el vyaN dah-ree-vay" },
    ],
  },
  {
    id: "little",
    title: "Little words",
    intro: "Glue for real sentences. Worth memorising as a set.",
    rows: [
      { fr: "oui / non", en: "yes / no", pron: "wee / nohN" },
      { fr: "et / mais / ou", en: "and / but / or", pron: "ay / meh / oo" },
      { fr: "très / un peu / beaucoup", en: "very / a little / a lot", pron: "treh / uhN puh / boh-koo" },
      { fr: "ici / là", en: "here / there", pron: "ee-see / lah" },
      { fr: "maintenant", en: "now", pron: "maN-tuh-nahN" },
      { fr: "aujourd'hui / demain / hier", en: "today / tomorrow / yesterday", pron: "oh-zhoor-dwee / duh-maN / yair" },
    ],
  },
];
