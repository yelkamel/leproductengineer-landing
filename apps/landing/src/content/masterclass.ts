/*
 * Tous les textes du tunnel masterclass, au même endroit.
 *
 * Source : docs/masterclass/copy.md, révision 2b (layou-grow / Marketing, ticket #2), et
 * docs/masterclass/testimonials.md. Chaque bloc garde l'identifiant de la copy en commentaire
 * (`[signup.hero.title]`…) : c'est la table de correspondance.
 * Les lignes `[À CONFIRMER : …]` de la copy sont omises, comme elle le demande : elles
 * reviennent ici quand Youcef les tranche. Les écrans ne contiennent aucune chaîne en dur.
 *
 * Les textes sans identifiant dans la copy (bouton « Retour », lien pour passer le quiz,
 * libellé du téléphone, libellés « Il reste », en-têtes du tableau) sont des ajouts
 * d'intégration, signalés « intégration ».
 */

export const COPY_STATUS: "brouillon" | "final" = "final";

export const ROUTES = {
  signup: "/masterclass/",
  quiz: "/masterclass/questionnaire/",
  video: "/masterclass/video/",
  offer: "/masterclass/formation/",
} as const;

export type FaqItem = { q: string; a: string };
export type Testimonial = { quote: string; name: string; role: string; kata: string; placeholder: boolean };
export type Benefit = { title: string; text?: string };
export type QuizStep = {
  /** Clé de la réponse côté données (QUIZ_QUESTION_IDS dans src/lib/masterclass). */
  id: "q1" | "q2" | "q3";
  question: string;
  /** Plusieurs choix possibles : les réponses partent jointes par MULTI_SEPARATOR. */
  multiple: boolean;
  options: string[];
};
export type ProgrammePart = { title: string; katas: Array<{ title: string; exercise: string }> };
export type TimeParts = { days: number; hours: number; minutes: number };

export const MULTI_SEPARATOR = " | ";

/** Espace insécable avant € : le symbole ne passe jamais seul à la ligne. */
export const price = { launch: "79,99\u00a0€", after: "299,99\u00a0€" } as const;

export const countdownUnits = { days: "jours", hours: "heures", minutes: "min", seconds: "sec" } as const;

/** Le temps restant en clair, pour `{compte_a_rebours}` dans une phrase. */
export function formatTimeLeft({ days, hours, minutes }: TimeParts): string {
  if (days > 0) return `${days} j ${hours} h`;
  if (hours > 0) return `${hours} h ${minutes} min`;
  return `${Math.max(minutes, 1)} min`;
}

/** `[DATE DE FIN DU LANCEMENT]` : « 15 décembre 2026 », à l'heure de Paris, jamais écrit en dur. */
export function formatLaunchDate(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" }).format(date);
}

/** `encore {compte_a_rebours}` : rien tant que le navigateur ne l'a pas calculé. */
const still = (left: string | null) => (left ? `, encore ${left}` : "");

/*
 * Règle de prix (Youcef, 2026-11-22) : une seule date de fin de lancement, la même pour tout le
 * monde. Avant : « 79,99 € au lancement, puis 299,99 € ». Après : 299,99 € partout, sans compte
 * à rebours ni mot « lancement ». Jamais de 299,99 € barré, de « valeur réelle » ni de
 * pourcentage de remise : 299,99 € n'a jamais été facturé.
 *
 * Chaque texte qui parle de prix existe en deux états, `running` et `over`.
 */
export type LaunchState = "running" | "over";

/** [sales.testimonials] ← testimonials.md. Tous des EXEMPLES : la copy interdit de les publier. */
const testimonials: Testimonial[] = [
  {
    quote:
      "On me demandait un filtre de plus sur un tableau. J'ai posé la question du kata au métier : la dernière fois que tu as eu besoin de ce chiffre, tu en as fait quoi ? En fait, ils voulaient être prévenus quand une valeur dépassait un seuil. Une alerte au lieu d'un écran.",
    name: "Prénom N.",
    role: "Dev full-stack, 4 ans d'expérience",
    kata: "Kata 3 · Trouver le vrai problème",
    placeholder: true,
  },
  {
    quote:
      "En entretien, on m'a demandé une décision produit que j'avais prise. J'ai ouvert mon dossier de fil rouge et j'ai déroulé le découpage en trois incréments. Pour une fois, je n'ai pas parlé que de code.",
    name: "Prénom N.",
    role: "Dev mobile, en recherche d'un poste de Product Engineer",
    kata: "Kata 11 · Livrer, mesurer, itérer (projet final)",
    placeholder: true,
  },
  {
    quote:
      "Je codais l'état plein et je découvrais le reste en review. Maintenant, avant chaque écran, j'écris vide, chargement, erreur, plein dans le ticket. Les questions arrivent avant le code, plus après.",
    name: "Prénom N.",
    role: "Lead dev dans une startup",
    kata: "Kata 6 · Le parcours avant l'écran",
    placeholder: true,
  },
  {
    quote:
      "J'écris un ADR d'une page pour chaque choix structurant chez mes clients. Quand la question de la stack revient en réunion, j'ouvre le fichier au lieu de refaire le débat.",
    name: "Prénom N.",
    role: "Freelance, développeur web",
    kata: "Kata 9 · Choisir sa stack sans religion",
    placeholder: true,
  },
  {
    quote:
      "J'ai installé les kits dans mon agent de code. Avant, il fonçait dans l'implémentation. Maintenant il me demande le problème et les états avant d'écrire quoi que ce soit. C'est moins rapide au début, et plus juste à la fin.",
    name: "Prénom N.",
    role: "Dev back-end, travaille avec un agent IA au quotidien",
    kata: "Les kits SKILL.md",
    placeholder: true,
  },
];

/** [video.countdown_band] : la même phrase sur la page vidéo et la page de vente. Absent après le lancement. */
const countdownBand = {
  title: (date: string) => `La formation est à ${price.launch} jusqu'au ${date}.`,
  // intégration : « Il reste » précède les cases du compte à rebours.
  left: "Il reste",
  note: `Ensuite, elle passe à ${price.after}.`,
};

export const masterclass = {
  name: "Du ticket à la décision",
  footer: "Le Product Engineer · Youcef El Kamel",
  home: "Le Product Engineer",
  countdownBand,

  signup: {
    meta: {
      title: "Du ticket à la décision · Masterclass gratuite",
      description:
        "En 40 minutes, ce que fait un Product Engineer avant d'ouvrir l'éditeur : trouver le problème derrière la demande, prévoir l'écran dans tous ses états, choisir la tech qui sert le produit.",
    },
    // [signup.kicker]
    kicker: "Masterclass gratuite · 40 minutes · en vidéo",
    // [signup.hero.title]
    title: { before: "Arrête de coder des features que", highlight: "personne", after: "n'utilise." },
    // [signup.hero.subtitle]
    lead:
      "En 40 minutes, je te montre ce que je fais avant d'ouvrir l'éditeur : trouver le problème derrière la demande, prévoir l'écran dans tous ses états, choisir la tech qui sert le produit. Puis on prend un ticket banal et on le déroule ensemble, de la demande jusqu'à la mesure. Avec les chiffres de mes apps, et les erreurs qui m'ont coûté le plus cher.",
    byline: { name: "Youcef El Kamel", role: "Product Engineer" },
    // [signup.form] + [signup.form.consent] + [signup.form.errors]
    form: {
      // [signup.hero.masterclass_name]
      kicker: "Du ticket à la décision",
      subtitle: "Penser comme un Product Engineer, en 40 minutes.",
      title: "Reçois la masterclass",
      firstName: { label: "Ton prénom", placeholder: "Camille", invalid: "Il me faut ton prénom." },
      email: { label: "Ton e-mail", placeholder: "camille@exemple.fr", invalid: "Cette adresse ne ressemble pas à un e-mail." },
      // intégration : le ticket #3 prévoit un téléphone facultatif, absent de la copy.
      phone: { label: "Ton téléphone (facultatif)", placeholder: "06 12 34 56 78", invalid: "Ce numéro ne ressemble pas à un téléphone." },
      consent: {
        label:
          "J'accepte de recevoir la masterclass et les e-mails de Youcef El Kamel sur la formation Le Product Engineer. Un lien de désinscription est présent dans chaque e-mail.",
        invalid: "Coche la case pour recevoir la vidéo.",
      },
      submit: "Je veux la masterclass",
      pending: "Inscription…",
      error: "Ça n'est pas passé. Réessaie dans une seconde.",
      fineprint: "Gratuit. Trois questions rapides, et la vidéo s'ouvre.",
    },
    // [signup.for_you]
    forYou: {
      title: "C'est fait pour toi si…",
      items: [
        "Tu es dev (front, back, mobile, full-stack) et tu livres déjà en production.",
        "Tu as déjà livré une feature propre, testée, en prod… dont presque personne ne s'est servi.",
        "Tu veux peser sur les décisions, pas seulement fermer des tickets.",
        "Tu codes avec un agent IA, et tu vois que ce qui te ralentit maintenant, c'est le flou de ce que tu lui demandes.",
      ],
    },
    // [signup.not_for_you]
    notForYou: {
      title: "Ce n'est pas pour toi si…",
      items: [
        "Tu cherches à apprendre à coder. Ici, on part du principe que tu sais déjà.",
        "Tu veux devenir PM et ne plus toucher au code. Ici, on décide et on construit.",
      ],
    },
    // [signup.bio]
    guide: {
      title: "Qui anime la masterclass",
      name: "Youcef El Kamel, Product Engineer.",
      text:
        "Dix ans d'ingénierie, dont sept à construire des apps web et mobiles. J'ai été CTO et cofondateur d'Evolum, une app de méditation montée sans levée de fonds, qui a atteint 120\u00a0k€ de revenus mensuels au pic. J'ai été lead dev mobile chez Renault Digital. J'ai construit BeeDone seul, et je suis coassocié d'UpDrive, une app de facturation pour chauffeurs VTC.",
      says:
        "Tout ce que je montre dans la vidéo vient de ces apps : de vrais utilisateurs, de vrais chiffres, et des décisions que j'ai souvent mal prises la première fois.",
      portraitAlt: "Youcef El Kamel en karatéka dessiné, ceinture noire",
      // [signup.proof_tiles] : 4 tuiles, la 5e (4,8/5) retirée comme la copy l'autorise.
      proofs: [
        { value: "10 ans", label: "d'ingénierie, dont 7 ans d'apps web et mobile" },
        { value: "0 → 120\u00a0k€", label: "de revenus mensuels au pic, sans levée (Evolum, quand j'en étais CTO)" },
        { value: "178\u00a0959", label: "personnes dans un onboarding que je décortique étape par étape dans la vidéo" },
        { value: "1\u00a0000+", label: "chauffeurs VTC qui paient UpDrive" },
      ],
    },
    // [signup.faq]
    faq: {
      title: "Questions fréquentes",
      items: [
        { q: "La masterclass est vraiment gratuite ?", a: "Oui. Tu donnes ton prénom et ton e-mail, tu réponds à trois questions, et la vidéo s'ouvre." },
        {
          q: "Tu vas me vendre quelque chose ?",
          a: "Oui, et je préfère te le dire maintenant. À la fin de la vidéo, je te présente ma formation Le Product Engineer, qui est payante. Les 40 minutes tiennent debout toutes seules : tu repars avec la méthode et trois gestes à faire dès ton prochain ticket, sans rien acheter.",
        },
        {
          q: "Il faut quel niveau ?",
          a: "Il faut savoir coder et avoir déjà livré quelque chose, même petit. Le langage n'a pas d'importance : les exemples viennent d'apps mobiles et web, mais la méthode ne dépend pas d'une stack.",
        },
        { q: "C'est en direct ?", a: "Non. C'est une vidéo enregistrée. Tu la regardes quand tu veux, tu peux la mettre en pause et revenir." },
        { q: "Je vais recevoir combien d'e-mails ?", a: "Chaque e-mail a un lien de désinscription, un clic suffit." },
      ] satisfies FaqItem[],
    },
    // intégration : CTA répété en bas de page (ticket #3), avec les mots de la copy.
    final: { title: "Du ticket à la décision", lead: "Penser comme un Product Engineer, en 40 minutes.", cta: "Je veux la masterclass" },
  },

  quiz: {
    meta: { title: "Trois questions · Du ticket à la décision" },
    // [quiz.intro]
    intro: "Trois questions, trente secondes. Elles me disent à qui je parle.",
    progressLabel: "Progression du questionnaire",
    // [quiz.progress]
    stepOf: (n: number, total: number) => `Question ${n} sur ${total}`,
    single: "Un seul choix",
    multiple: "Plusieurs choix possibles",
    // intégration
    back: "Retour",
    next: "Continuer",
    skip: "Passer et voir la masterclass",
    // [quiz.submit]
    finish: "Voir la masterclass",
    finishNote: "La vidéo démarre sur la page suivante.",
    pending: "Un instant…",
    steps: [
      {
        // [quiz.q1]
        id: "q1",
        question: "Où tu en es aujourd'hui ?",
        multiple: false,
        options: [
          "Dev depuis moins de 2 ans",
          "Dev depuis 2 à 5 ans",
          "Dev depuis plus de 5 ans",
          "Lead dev, tech lead ou CTO",
          "Freelance ou indépendant",
          "Je construis mon propre produit",
        ],
      },
      {
        // [quiz.q2]
        id: "q2",
        question: "Comment tu codes avec l'IA en ce moment ?",
        multiple: false,
        options: [
          "Je n'utilise pas d'IA pour coder",
          "De l'autocomplétion, et des questions dans un chat",
          "Un agent de code à qui je confie des tickets entiers",
          "Un agent avec des specs, des règles ou des kits que j'ai écrits",
          "Plusieurs agents qui avancent en parallèle",
        ],
      },
      {
        // [quiz.q3] : multi-sélection voulue par la copy.
        id: "q3",
        question: "Ce que tu veux en sortir",
        multiple: true,
        options: [
          "Décrocher un poste de Product Engineer",
          "Peser dans les décisions produit là où je suis",
          "Lancer ou faire grandir mon propre produit",
          "Mieux briefer mon agent IA pour qu'il livre juste",
          "En freelance : vendre plus que des lignes de code",
        ],
      },
    ] satisfies QuizStep[],
  },

  video: {
    meta: { title: "Du ticket à la décision · La masterclass" },
    // [video.headline] + [video.subheadline]
    title: { before: "Du ticket à la décision :", highlight: "penser", after: "comme un Product Engineer" },
    lead: "40 minutes. Le produit, le design, la tech, puis un ticket banal déroulé de la demande à la mesure. Prends une feuille, je te dirai quand t'en servir.",
    player: {
      placeholderTitle: "La vidéo arrive ici",
      placeholderText: "Emplacement de la vidéo : à brancher dès que l'URL d'intégration est prête.",
      iframeTitle: "Masterclass : Du ticket à la décision",
    },
    /** URL d'intégration de la vidéo (YouTube, Vimeo, Bunny…). null = emplacement provisoire. */
    embedUrl: null as string | null,
    // [video.chapters] : les repères du script, à recaler sur la vidéo montée.
    chaptersTitle: "Les chapitres",
    chapters: [
      { at: "00:00", title: "Le bouton dont j'étais fier" },
      { at: "02:10", title: "Ce que tu vas faire de ces 40 minutes" },
      { at: "04:00", title: "Le ticket dit quoi, jamais pourquoi" },
      { at: "06:30", title: "Les trois casquettes" },
      { at: "09:20", title: "Produit : cinq lignes avant de coder" },
      { at: "12:00", title: "Produit : un persona se mesure" },
      { at: "17:30", title: "Design : le parcours avant l'écran" },
      { at: "21:45", title: "Tech : ce que l'IA a changé, et ce qu'elle n'a pas changé" },
      { at: "25:45", title: "Exemple complet : « Ajoute un export PDF »" },
      { at: "35:45", title: "Lundi matin" },
      { at: "37:30", title: "La formation, et la suite" },
    ],
    // [video.offer_card]
    offer: {
      title: "La formation Le Product Engineer",
      price: { running: price.launch, over: price.after },
      /** Lancement en cours : « au lancement, jusqu'au {date}. Puis 299,99 €. » Terminé : rien. */
      priceNote: (date: string) => `au lancement, jusqu'au ${date}. Puis ${price.after}.`,
      lead: "Ce qu'on a fait sur l'export PDF, tu le fais sur ton propre projet, étape par étape.",
      benefits: [
        {
          title: "Onze katas, de la demande au dossier final.",
          text: "Produit, design, tech. Chaque kata : une vidéo courte, un exercice sur ton projet, une checklist qui te dit quand c'est fait.",
        },
        {
          title: "Un kit par kata pour ton agent IA.",
          text: "Un kit à installer dans ton agent de code, avec son fichier SKILL.md, pour qu'il te demande le problème et les états avant d'écrire une ligne.",
        },
        {
          title: "Un dossier de décisions à montrer.",
          text: "Problème, découpage, parcours, choix de stack, modèle de données, plan de mesure. De quoi parler en entretien d'autre chose que de ton code.",
        },
      ] satisfies Benefit[],
      cta: "Voir le détail de la formation",
    },
  },

  offer: {
    meta: { title: "La formation Le Product Engineer" },
    back: "Retour à la masterclass",
    // [sales.hero.kicker] + [sales.hero.title] + [sales.hero.subtitle]
    kicker: "Tu as vu la méthode sur mon exemple.",
    title: { before: "Maintenant, fais-la sur", highlight: "ton projet.", after: "" },
    lead:
      "Dans la vidéo, j'ai déroulé un export PDF de la demande à la mesure, et c'est moi qui décidais. Dans la formation, c'est toi : onze katas sur ton propre projet, une checklist à chaque étape, ton agent IA à côté. À la fin, tu as un dossier de décisions écrit, du problème au plan de mesure.",
    cta: { running: `Je rejoins la formation · ${price.launch}`, over: `Je rejoins la formation · ${price.after}` },
    /** Lancement en cours seulement : « 79,99 € jusqu'au {date}, encore {compte_a_rebours}. Puis 299,99 €. » */
    ctaNote: (date: string, left: string | null) => `${price.launch} jusqu'au ${date}${still(left)}. Puis ${price.after}.`,
    // [sales.gap]
    gap: {
      title: "Ce que la vidéo ne peut pas faire à ta place",
      paragraphs: [
        "Regarder quelqu'un découper un problème, ça donne l'impression de savoir le faire. Le jour où ton lead te dit « ajoute un bouton », l'impression ne tient pas.",
        "Ce qui tient, c'est de l'avoir fait. Une fois sur un problème à toi, avec un livrable écrit, puis une deuxième fois, puis une troisième. La formation, c'est ça : chaque geste de la vidéo devient un exercice sur le même projet, avec une checklist qui ne se coche pas tant que ce n'est pas fait.",
      ],
      table: {
        head: ["Dans la vidéo", "Dans la formation"] as const,
        rows: [
          ["Les cinq lignes, sur mon export PDF", "Kata 3 : tu les écris sur une demande de ton projet"],
          ["Trois incréments, choisis par moi", "Kata 4 : tu découpes ta feature et tu défends le premier"],
          ["Les quatre risques, en deux minutes", "Kata 5 : ta carte des risques et le test à lancer"],
          ["Les états d'un écran", "Kata 6 : ton parcours complet, état par état"],
          ["Un ADR évoqué", "Kata 9 : ton ADR d'une page"],
          ["Une métrique posée", "Kata 11 : ton plan de livraison et de mesure"],
        ] as const,
      },
    },
    // [sales.programme]
    programme: {
      title: "Ce qu'il y a dedans",
      lead: "Une introduction et trois modules. Onze katas. Chaque kata, c'est une vidéo courte, un exercice sur ton projet fil rouge avec sa checklist, et un kit pour ton agent IA.",
      kata: (n: number) => `Kata ${n}`,
      parts: [
        {
          title: "Introduction : ce qu'est vraiment un Product Engineer",
          katas: [
            { title: "Du dev qui exécute au dev qui décide", exercise: "Tu fais ton auto-diagnostic sur les trois casquettes et tu choisis celle à muscler en premier." },
            { title: "Comment suivre la formation", exercise: "Tu choisis ton projet fil rouge : utilisateur visé, problème, résultat attendu, en trois lignes." },
          ],
        },
        {
          title: "Module 1 · Produit : comprendre avant de construire",
          katas: [
            { title: "Trouver le vrai problème", exercise: "Tu reformules une demande en problème, hypothèse et métrique, avec la question à poser à un utilisateur." },
            { title: "Prioriser et découper", exercise: "Tu découpes ta feature en trois incréments livrables et tu argumentes lequel part en premier." },
            { title: "Tester les risques avant le code", exercise: "Tu remplis la carte des quatre risques et tu choisis le test à lancer, avec son critère de réussite." },
          ],
        },
        {
          title: "Module 2 · Design : des choix d'interface défendables",
          katas: [
            { title: "Le parcours avant l'écran", exercise: "Tu dessines le parcours complet et tous ses états : vide, chargement, erreur, plein." },
            { title: "Hiérarchie visuelle et design system minimal", exercise: "Tu critiques un écran avec cinq règles et tu sors les trois corrections prioritaires." },
            { title: "Prototyper et tester en trente minutes", exercise: "Tu testes ton prototype avec au moins trois personnes et tu classes ce qui bloque." },
          ],
        },
        {
          title: "Module 3 · Tech : la technique au service du produit",
          katas: [
            { title: "Choisir sa stack sans religion", exercise: "Tu écris un ADR d'une page : contexte, options, décision, conséquences." },
            { title: "Modéliser les données à partir des usages", exercise: "Tu pars des écrans et des requêtes pour arriver au schéma, aux index et aux règles d'accès." },
            { title: "Livrer, mesurer, itérer", exercise: "Projet final : ton dossier de décisions et ton plan de mesure." },
          ],
        },
      ] satisfies ProgrammePart[],
    },
    // [sales.programme.belts]
    belts: {
      title: "Les ceintures",
      text: "Chaque kata validé pose un cran. Tu valides un kata quand toute la checklist de son exercice est cochée. Une nouvelle couleur tous les deux katas, de la blanche à la noire, et la noire au dernier.",
    },
    // [sales.programme.skills]
    skills: {
      title: "Les kits pour ton agent IA",
      text: "Onze kits, un par kata, chacun avec son fichier SKILL.md, à installer dans ton agent de code (Claude Code, Codex, Cursor…). Quand tu lui donnes un ticket, il ne fonce plus dans le code : il te demande le problème, il découpe, il liste les états, il écrit l'ADR avec toi. C'est toi qui décides.",
    },
    // [sales.deliverable]
    deliverable: {
      title: "Ce que tu as à la fin",
      text: "Un projet fil rouge avec ses décisions écrites, du problème au plan de mesure. Le genre de dossier que tu ouvres en entretien quand on te demande « parle-moi d'une décision produit que tu as prise ». Tu n'as pas à improviser : tu l'as sous les yeux.",
    },
    // [sales.for_you] + [sales.not_for_you]
    forYou: {
      title: "Pour qui",
      items: [
        "Tu es dev (front, back, mobile, full-stack) et tu livres déjà en production.",
        "Tu veux peser sur les décisions, pas seulement fermer des tickets.",
        "Tu vises un poste de Product Engineer en startup ou en scale-up.",
        "Tu es freelance et tu veux vendre une décision, pas seulement des jours de code.",
        "Tu travailles avec un agent IA et tu veux qu'il construise la bonne chose, pas juste vite.",
      ],
    },
    notForYou: {
      title: "Pas pour qui",
      items: [
        "Tu cherches à apprendre à coder : la formation ne t'apprend ni un langage ni un framework.",
        "Tu veux devenir PM et ne plus toucher au code : un Product Engineer décide et construit.",
        "Tu veux un certificat plutôt qu'un dossier de vraies décisions.",
        "Tu veux regarder des vidéos sans faire les exercices : sans eux, il ne reste que ce que tu as déjà vu dans la masterclass.",
      ],
    },
    testimonials: { title: "Ce qu'ils en disent", badge: "Exemple · à remplacer", items: testimonials },
    // [sales.price] : la carte collante.
    card: {
      title: "Le tarif",
      price: { running: price.launch, over: price.after },
      /** Lancement en cours seulement. */
      priceNote: `au lancement, puis ${price.after}.`,
      deadline: (date: string, left: string | null) =>
        `Le tarif de lancement s'arrête le ${date}, pour tout le monde.${left ? ` Il reste ${left}.` : ""}`,
      includesTitle: "Ce que tu as pour ce prix :",
      includes: [
        "Les onze katas : vidéos, exercices, checklists",
        "Les onze kits pour ton agent IA",
        "Le projet final : ton dossier de décisions, du problème au plan de mesure",
        "Ton espace, où tes réponses aux exercices sont enregistrées",
        "Sept ceintures, une nouvelle tous les deux katas, la noire au kata 11",
      ],
      buy: "Je rejoins la formation",
      // intégration : le paiement est un ticket à venir.
      buyPlaceholder: "Paiement bientôt disponible",
    },
    // [sales.faq] : « Et si ça ne me convient pas ? » attend sa réponse, elle n'est pas affichée.
    faq: {
      title: "Questions fréquentes",
      first: {
        q: "J'ai déjà vu la masterclass. Qu'est-ce que la formation m'apporte de plus ?",
        a: "La masterclass te montre la méthode sur mon exemple. La formation te la fait appliquer sur ton projet : onze exercices avec leur checklist, les kits pour ton agent, et un dossier de décisions écrit à la fin. Le tableau plus haut met chaque geste de la vidéo en face de son kata.",
      } satisfies FaqItem,
      /** Lancement en cours seulement : la question saute après. */
      launchOnly: (date: string): FaqItem => ({
        q: `Pourquoi ${price.launch} maintenant et ${price.after} ensuite ?`,
        a: `Parce que la formation se lance. Jusqu'au ${date}, elle est à ${price.launch} pour tout le monde. Après cette date, elle est à ${price.after}.`,
      }),
      items: [
        {
          q: "Les vidéos sont toutes prêtes ?",
          a: "Les exercices et les kits sont déjà accessibles, et chaque vidéo arrive dans ton espace dès qu'elle est prête.",
        },
        {
          q: "Combien de temps ça prend ?",
          a: "Les vidéos sont prévues à moins de dix minutes chacune, environ 87 minutes au total. Le vrai temps, c'est celui des exercices, et il dépend de ton projet.",
        },
        {
          q: "J'ai besoin d'un projet à moi ?",
          a: "Oui, et il peut être petit. Une idée d'app, un outil interne, une feature de ton boulot que tu peux décrire sans secret d'entreprise. Le kata 2 sert à le choisir.",
        },
        { q: "Je n'utilise pas d'agent IA, ça sert quand même ?", a: "Oui. La méthode tient sans IA. Les kits servent à ceux qui en ont un." },
      ] satisfies FaqItem[],
    },
    // [sales.final_cta]
    final: {
      title: "Tu as vu comment je décide sur mon exemple. La formation te fait décider sur ton projet, onze fois, jusqu'à ce que ce soit ta façon de travailler.",
      cta: { running: `Je rejoins la formation · ${price.launch}`, over: `Je rejoins la formation · ${price.after}` },
      /** Lancement en cours seulement. */
      note: (date: string) => `${price.launch} jusqu'au ${date}. Puis ${price.after}.`,
    },
  },
} as const;
