import type { Module } from "./schema";

/**
 * Version publique du programme : la structure (tomes, katas, titres) est réelle, le contenu
 * des leçons (notes vidéo, skills, exercices) est réservé à la formation.
 */
export const curriculum: Module[] = [
  {
    "id": "introduction",
    "slug": "introduction",
    "order": 0,
    "kicker": "Introduction",
    "title": "Ce qu'est vraiment un Product Engineer",
    "tagline": "Le dev qui ne fait pas qu'exécuter : il comprend, il choisit, il livre.",
    "outcome": "Tu sais expliquer le rôle en une phrase, tu connais tes points forts et tu as choisi ton projet fil rouge.",
    "lessons": [
      {
        "id": "intro-role",
        "slug": "le-role",
        "title": "Du dev qui exécute au dev qui décide",
        "summary": "Product + design + tech : les trois casquettes, ce qui différencie le Product Engineer d'un PM, d'un designer et d'un full-stack, et pourquoi les startups le recrutent.",
        "video": {
          "status": "placeholder",
          "targetMinutes": 6,
          "prep": {
            "hook": "Réservé à la formation.",
            "keyPoints": [
              "Réservé à la formation.",
              "Réservé à la formation."
            ],
            "story": "Réservé à la formation.",
            "takeaway": "Réservé à la formation."
          }
        },
        "skill": {
          "name": "pe-role-check",
          "description": "Évalue une tâche ou un ticket sous les trois angles du Product Engineer (produit, design, tech) avant de commencer à coder.",
          "body": "Réservé à la formation."
        },
        "exercise": {
          "id": "auto-diagnostic",
          "title": "Ton auto-diagnostic",
          "brief": "Réservé à la formation.",
          "deliverable": "Réservé à la formation.",
          "achievement": "Réservé à la formation.",
          "checklist": [
            "Réservé à la formation."
          ]
        }
      },
      {
        "id": "intro-methode",
        "slug": "la-methode",
        "title": "Comment suivre la formation",
        "summary": "Un projet fil rouge, un livrable par leçon, un kit à installer dans ton agent IA. Tu n'apprends pas un cours : tu prends des décisions sur un vrai sujet.",
        "video": {
          "status": "placeholder",
          "targetMinutes": 4,
          "prep": {
            "hook": "Réservé à la formation.",
            "keyPoints": [
              "Réservé à la formation.",
              "Réservé à la formation."
            ],
            "story": "Réservé à la formation.",
            "takeaway": "Réservé à la formation."
          }
        },
        "skill": {
          "name": "pe-fil-rouge",
          "description": "Aide à choisir et cadrer un projet fil rouge réaliste pour la formation Product Engineer.",
          "body": "Réservé à la formation."
        },
        "exercise": {
          "id": "fil-rouge",
          "title": "Choisis ton fil rouge",
          "brief": "Réservé à la formation.",
          "deliverable": "Réservé à la formation.",
          "achievement": "Réservé à la formation.",
          "checklist": [
            "Réservé à la formation."
          ]
        }
      }
    ]
  },
  {
    "id": "produit",
    "slug": "produit",
    "order": 1,
    "kicker": "Module 1",
    "title": "Produit : comprendre avant de construire",
    "tagline": "Le vrai besoin, les bonnes priorités, les risques testés avant le code.",
    "outcome": "Tu transformes une demande floue en problème clair, tu découpes en incréments livrables et tu sais quoi tester avant de coder.",
    "lessons": [
      {
        "id": "produit-probleme",
        "slug": "le-vrai-probleme",
        "title": "Trouver le vrai problème",
        "summary": "Une demande de feature est une solution déguisée. On remonte au problème, à l'utilisateur qui l'a et au signal qui prouve qu'il existe.",
        "video": {
          "status": "placeholder",
          "targetMinutes": 8,
          "prep": {
            "hook": "Réservé à la formation.",
            "keyPoints": [
              "Réservé à la formation.",
              "Réservé à la formation."
            ],
            "story": "Réservé à la formation.",
            "takeaway": "Réservé à la formation."
          }
        },
        "skill": {
          "name": "pe-problem-framing",
          "description": "Reformule une demande de feature en problème utilisateur, hypothèse et métrique de succès.",
          "body": "Réservé à la formation."
        },
        "exercise": {
          "id": "reformuler-demande",
          "title": "Reformule une demande",
          "brief": "Réservé à la formation.",
          "deliverable": "Réservé à la formation.",
          "achievement": "Réservé à la formation.",
          "checklist": [
            "Réservé à la formation."
          ]
        }
      },
      {
        "id": "produit-prioriser",
        "slug": "prioriser-et-decouper",
        "title": "Prioriser et découper",
        "summary": "Impact, effort, confiance : choisir ce qui passe en premier, puis découper jusqu'au plus petit incrément qui apprend quelque chose.",
        "video": {
          "status": "placeholder",
          "targetMinutes": 8,
          "prep": {
            "hook": "Réservé à la formation.",
            "keyPoints": [
              "Réservé à la formation.",
              "Réservé à la formation."
            ],
            "story": "Réservé à la formation.",
            "takeaway": "Réservé à la formation."
          }
        },
        "skill": {
          "name": "pe-slice-scope",
          "description": "Découpe une feature en incréments verticaux livrables, classés par valeur d'apprentissage.",
          "body": "Réservé à la formation."
        },
        "exercise": {
          "id": "trois-increments",
          "title": "Trois incréments",
          "brief": "Réservé à la formation.",
          "deliverable": "Réservé à la formation.",
          "achievement": "Réservé à la formation.",
          "checklist": [
            "Réservé à la formation."
          ]
        }
      },
      {
        "id": "produit-risques",
        "slug": "risques-et-tests",
        "title": "Tester les risques avant le code",
        "summary": "Valeur, utilisabilité, faisabilité, viabilité : repérer le risque qui peut tout faire tomber et le tester pour pas cher, avant de construire.",
        "video": {
          "status": "placeholder",
          "targetMinutes": 9,
          "prep": {
            "hook": "Réservé à la formation.",
            "keyPoints": [
              "Réservé à la formation.",
              "Réservé à la formation."
            ],
            "story": "Réservé à la formation.",
            "takeaway": "Réservé à la formation."
          }
        },
        "skill": {
          "name": "pe-risk-map",
          "description": "Dresse la carte des risques d'une feature (valeur, utilisabilité, faisabilité, viabilité) et propose le test le moins cher pour chacun.",
          "body": "Réservé à la formation."
        },
        "exercise": {
          "id": "carte-risques",
          "title": "Ta carte des risques",
          "brief": "Réservé à la formation.",
          "deliverable": "Réservé à la formation.",
          "achievement": "Réservé à la formation.",
          "checklist": [
            "Réservé à la formation."
          ]
        }
      }
    ]
  },
  {
    "id": "design",
    "slug": "design",
    "order": 2,
    "kicker": "Module 2",
    "title": "Design : des choix d'interface défendables",
    "tagline": "Le parcours avant l'écran, une hiérarchie claire, un test avec de vrais gens.",
    "outcome": "Tu dessines un parcours complet avec tous ses états, tu critiques un écran avec des règles et tu testes un prototype en trente minutes.",
    "lessons": [
      {
        "id": "design-parcours",
        "slug": "le-parcours",
        "title": "Le parcours avant l'écran",
        "summary": "On ne dessine pas un écran, on dessine un chemin. Et chaque étape a ses états : vide, chargement, erreur, succès.",
        "video": {
          "status": "placeholder",
          "targetMinutes": 7,
          "prep": {
            "hook": "Réservé à la formation.",
            "keyPoints": [
              "Réservé à la formation.",
              "Réservé à la formation."
            ],
            "story": "Réservé à la formation.",
            "takeaway": "Réservé à la formation."
          }
        },
        "skill": {
          "name": "pe-user-flow",
          "description": "Décrit le parcours utilisateur d'une feature et liste tous les états à concevoir pour chaque étape.",
          "body": "Réservé à la formation."
        },
        "exercise": {
          "id": "flow-et-etats",
          "title": "Ton parcours et ses états",
          "brief": "Réservé à la formation.",
          "deliverable": "Réservé à la formation.",
          "achievement": "Réservé à la formation.",
          "checklist": [
            "Réservé à la formation."
          ]
        }
      },
      {
        "id": "design-hierarchie",
        "slug": "hierarchie-et-systeme",
        "title": "Hiérarchie visuelle et design system minimal",
        "summary": "Une action principale par écran, de l'espace, une échelle typographique, des tokens. Assez de système pour être cohérent, pas plus.",
        "video": {
          "status": "placeholder",
          "targetMinutes": 9,
          "prep": {
            "hook": "Réservé à la formation.",
            "keyPoints": [
              "Réservé à la formation.",
              "Réservé à la formation."
            ],
            "story": "Réservé à la formation.",
            "takeaway": "Réservé à la formation."
          }
        },
        "skill": {
          "name": "pe-ui-review",
          "description": "Critique un écran (capture ou code) avec des règles de hiérarchie, de cohérence et d'accessibilité, puis propose des corrections priorisées.",
          "body": "Réservé à la formation."
        },
        "exercise": {
          "id": "critique-ecran",
          "title": "Critique un écran",
          "brief": "Réservé à la formation.",
          "deliverable": "Réservé à la formation.",
          "achievement": "Réservé à la formation.",
          "checklist": [
            "Réservé à la formation."
          ]
        }
      },
      {
        "id": "design-tester",
        "slug": "tester-en-30-minutes",
        "title": "Prototyper et tester en trente minutes",
        "summary": "Cinq personnes, une tâche, aucune explication : tu vois en une demi-heure ce que tu n'aurais jamais vu seul.",
        "video": {
          "status": "placeholder",
          "targetMinutes": 8,
          "prep": {
            "hook": "Réservé à la formation.",
            "keyPoints": [
              "Réservé à la formation.",
              "Réservé à la formation."
            ],
            "story": "Réservé à la formation.",
            "takeaway": "Réservé à la formation."
          }
        },
        "skill": {
          "name": "pe-usability-test",
          "description": "Prépare un test utilisateur court (script, tâches, grille d'observation) puis aide à synthétiser les résultats.",
          "body": "Réservé à la formation."
        },
        "exercise": {
          "id": "test-utilisateur",
          "title": "Ton premier test",
          "brief": "Réservé à la formation.",
          "deliverable": "Réservé à la formation.",
          "achievement": "Réservé à la formation.",
          "checklist": [
            "Réservé à la formation."
          ]
        }
      }
    ]
  },
  {
    "id": "tech",
    "slug": "tech",
    "order": 3,
    "kicker": "Module 3",
    "title": "Tech : la technique au service du produit",
    "tagline": "Une stack choisie avec des critères, des données pensées pour l'usage, une livraison mesurée.",
    "outcome": "Tu défends un choix de stack par écrit, tu modélises tes données à partir des usages et tu livres avec un plan de mesure.",
    "lessons": [
      {
        "id": "tech-stack",
        "slug": "choisir-sa-stack",
        "title": "Choisir sa stack sans religion",
        "summary": "Équipe, délai, coût, échelle, recrutement : on choisit avec des critères et on l'écrit dans une décision d'architecture (ADR).",
        "video": {
          "status": "placeholder",
          "targetMinutes": 9,
          "prep": {
            "hook": "Réservé à la formation.",
            "keyPoints": [
              "Réservé à la formation.",
              "Réservé à la formation."
            ],
            "story": "Réservé à la formation.",
            "takeaway": "Réservé à la formation."
          }
        },
        "skill": {
          "name": "pe-stack-decision",
          "description": "Compare des options techniques avec des critères produit et rédige une décision d'architecture (ADR) d'une page.",
          "body": "Réservé à la formation."
        },
        "exercise": {
          "id": "ecrire-adr",
          "title": "Écris ton ADR",
          "brief": "Réservé à la formation.",
          "deliverable": "Réservé à la formation.",
          "achievement": "Réservé à la formation.",
          "checklist": [
            "Réservé à la formation."
          ]
        }
      },
      {
        "id": "tech-donnees",
        "slug": "modeliser-les-donnees",
        "title": "Modéliser les données à partir des usages",
        "summary": "On part des écrans et des requêtes, pas des entités. Lectures, écritures, droits d'accès : le modèle sert l'usage.",
        "video": {
          "status": "placeholder",
          "targetMinutes": 10,
          "prep": {
            "hook": "Réservé à la formation.",
            "keyPoints": [
              "Réservé à la formation.",
              "Réservé à la formation."
            ],
            "story": "Réservé à la formation.",
            "takeaway": "Réservé à la formation."
          }
        },
        "skill": {
          "name": "pe-data-model",
          "description": "Dérive un modèle de données (SQL ou Firestore) des écrans et des usages, avec index et règles d'accès.",
          "body": "Réservé à la formation."
        },
        "exercise": {
          "id": "modele-donnees",
          "title": "Le modèle de ton fil rouge",
          "brief": "Réservé à la formation.",
          "deliverable": "Réservé à la formation.",
          "achievement": "Réservé à la formation.",
          "checklist": [
            "Réservé à la formation."
          ]
        }
      },
      {
        "id": "tech-livrer",
        "slug": "livrer-et-mesurer",
        "title": "Livrer, mesurer, itérer",
        "summary": "Feature flags, événements analytics, budget de performance, suivi des erreurs : la livraison n'est pas la fin, c'est le début de la mesure.",
        "video": {
          "status": "placeholder",
          "targetMinutes": 9,
          "prep": {
            "hook": "Réservé à la formation.",
            "keyPoints": [
              "Réservé à la formation.",
              "Réservé à la formation."
            ],
            "story": "Réservé à la formation.",
            "takeaway": "Réservé à la formation."
          }
        },
        "skill": {
          "name": "pe-ship-measure",
          "description": "Prépare la mise en production d'une feature : plan d'événements analytics, flag, surveillance et critères de décision.",
          "body": "Réservé à la formation."
        },
        "exercise": {
          "id": "plan-de-livraison",
          "title": "Ton plan de livraison (projet final)",
          "brief": "Réservé à la formation.",
          "deliverable": "Réservé à la formation.",
          "achievement": "Réservé à la formation.",
          "checklist": [
            "Réservé à la formation."
          ]
        }
      }
    ]
  }
];
