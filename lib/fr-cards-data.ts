// Generated from the reviewed French card text. See fr-cards.ts.
import type { FrCard } from './fr-cards.ts';

export const FR_CARDS: Record<string, { src: string; fr: FrCard }> = {
 "api-01": {
  "src": "09d7da56baaf2de7",
  "fr": {
   "title": "Pensez à un serveur de restaurant",
   "tag": "01 L’IDÉE",
   "deck": "Les API expliquées",
   "intro": "Vous n’entrez pas dans la cuisine. Vous demandez, et quelqu’un vous rapporte le résultat.",
   "items": [
    {
     "head": "Vous",
     "body": "L’appli qui veut quelque chose."
    },
    {
     "head": "Serveur",
     "body": "L’API. Il porte votre demande et rapporte la réponse."
    },
    {
     "head": "Cuisine",
     "body": "Le serveur informatique qui fait le travail."
    }
   ],
   "note": "API signifie Application Programming Interface : un ensemble de règles qui permet à un programme de demander quelque chose à un autre."
  }
 },
 "api-02": {
  "src": "ec2eb426e60fb156",
  "fr": {
   "title": "Vous utilisez des API tous les jours",
   "tag": "02 POURQUOI C’EST IMPORTANT",
   "deck": "Les API expliquées",
   "items": [
    {
     "head": "Appli météo",
     "body": "Demande les prévisions à un service météo."
    },
    {
     "head": "Connexion avec Google",
     "body": "Votre appli demande à Google de confirmer qui vous êtes."
    },
    {
     "head": "Paiement en ligne",
     "body": "Une boutique demande à une société de paiement de débiter votre carte."
    },
    {
     "head": "Cartes dans une appli de taxi",
     "body": "L’appli demande l’itinéraire à un service de cartographie."
    }
   ],
   "note": "Personne ne reconstruit la météo ou les cartes de zéro. On se connecte à quelqu’un qui les a déjà."
  }
 },
 "api-03": {
  "src": "e9950daad3f91878",
  "fr": {
   "title": "Les parties d’une requête",
   "tag": "03 LA COMMANDE",
   "deck": "Les API expliquées",
   "items": [
    {
     "head": "URL",
     "body": "Où vous demandez."
    },
    {
     "head": "Méthode",
     "body": "Ce que vous voulez faire."
    },
    {
     "head": "En-têtes",
     "body": "Des détails en plus, comme qui vous êtes et quel format vous voulez."
    },
    {
     "head": "Corps",
     "body": "Les données que vous envoyez. Les requêtes de lecture n’en ont généralement pas."
    }
   ]
  }
 },
 "api-04": {
  "src": "b0a6ae3e19de7fcc",
  "fr": {
   "title": "Dans une URL",
   "tag": "04 L’ADRESSE",
   "deck": "Les API expliquées",
   "items": [
    {
     "head": "URL de base",
     "body": "https://api.example.com est la porte d’entrée du service."
    },
    {
     "head": "Endpoint",
     "body": "/v1/weather est la ressource précise que vous voulez. v1 est la version."
    },
    {
     "head": "Paramètres de requête",
     "body": "Après le ?, des options en plus reliées par &. Ici : city et units."
    }
   ],
   "note": "L’adresse donnée en exemple est inventée."
  }
 },
 "api-05": {
  "src": "0dd6e988b2e6d3e8",
  "fr": {
   "title": "4 méthodes courantes",
   "tag": "05 LES VERBES",
   "deck": "Les API expliquées",
   "items": [
    {
     "head": "GET",
     "body": "Lire quelque chose. Exemple : voir un profil."
    },
    {
     "head": "POST",
     "body": "Créer quelque chose. Exemple : publier un commentaire."
    },
    {
     "head": "PATCH",
     "body": "Modifier une partie de quelque chose. Exemple : modifier votre bio."
    },
    {
     "head": "DELETE",
     "body": "Supprimer quelque chose. Exemple : effacer une photo."
    }
   ]
  }
 },
 "api-06": {
  "src": "f26df1bf335452dc",
  "fr": {
   "title": "À quoi servent les en-têtes",
   "tag": "06 LES DÉTAILS",
   "deck": "Les API expliquées",
   "intro": "Les en-têtes sont des étiquettes collées à votre requête, comme ce qu’on écrit sur une enveloppe.",
   "items": [
    {
     "head": "Content-Type",
     "body": "Indique au serveur le format que vous envoyez, souvent du JSON."
    },
    {
     "head": "Accept",
     "body": "Indique au serveur le format que vous voulez en retour."
    },
    {
     "head": "Authorization",
     "body": "Transporte votre clé ou votre token pour prouver qui vous êtes."
    }
   ]
  }
 },
 "api-07": {
  "src": "c15eaf87cb76b6d3",
  "fr": {
   "title": "Ce qui revient",
   "tag": "07 LA RÉPONSE",
   "deck": "Les API expliquées",
   "intro": "Beaucoup d’API répondent en JSON : des noms associés à des valeurs.",
   "items": [
    {
     "head": "Texte",
     "body": "Se place entre guillemets."
    },
    {
     "head": "Nombres et true/false",
     "body": "Écrits sans guillemets."
    }
   ],
   "note": "Ceci est un exemple inventé."
  }
 },
 "api-08": {
  "src": "9d5d48e9174a201e",
  "fr": {
   "title": "Les codes de statut",
   "tag": "08 LES SIGNAUX",
   "deck": "Les API expliquées",
   "items": [
    {
     "head": "200 OK",
     "body": "Ça a marché."
    },
    {
     "head": "401 Unauthorized",
     "body": "Vous n’avez pas prouvé qui vous êtes. Vérifiez votre clé."
    },
    {
     "head": "404 Not Found",
     "body": "Il n’y a rien à cette adresse."
    },
    {
     "head": "429 Too Many Requests",
     "body": "Ralentissez et réessayez plus tard."
    },
    {
     "head": "500 Server Error",
     "body": "Le problème vient de leur côté."
    }
   ]
  }
 },
 "api-09": {
  "src": "6da55d339b32acd9",
  "fr": {
   "title": "Clés d’API et tokens",
   "tag": "09 LA CLÉ",
   "deck": "Les API expliquées",
   "intro": "La plupart des API doivent savoir qui appelle, alors elles vous donnent une clé.",
   "items": [
    {
     "head": "Clé d’API",
     "body": "Une longue chaîne secrète, envoyée dans un en-tête ou dans l’URL."
    },
    {
     "head": "Token",
     "body": "Une clé qui expire et qui est souvent liée à la connexion d’un utilisateur."
    },
    {
     "head": "Gardez-la secrète",
     "body": "Ne mettez jamais de clés dans des captures d’écran, du code public ou des vidéos."
    }
   ],
   "note": "Si une clé fuite, supprimez-la dans le tableau de bord du service et créez-en une nouvelle."
  }
 },
 "api-10": {
  "src": "91110b427a4581c0",
  "fr": {
   "title": "Limites et pages",
   "tag": "10 LES RÈGLES",
   "deck": "Les API expliquées",
   "items": [
    {
     "head": "Limites de débit",
     "body": "Les services plafonnent le nombre de requêtes par minute. Si vous dépassez, vous recevez un 429."
    },
    {
     "head": "Pagination",
     "body": "Les longues listes arrivent par morceaux. Demandez la page 2, puis la page 3."
    },
    {
     "head": "Mise en cache",
     "body": "Gardez les réponses qui changent rarement au lieu de les redemander."
    }
   ],
   "note": "Lisez les limites dans la documentation avant de construire quoi que ce soit de gros."
  }
 },
 "api-11": {
  "src": "929ab6a50140638a",
  "fr": {
   "title": "Essayez-en une vraie maintenant",
   "tag": "11 À VOUS DE JOUER",
   "deck": "Les API expliquées",
   "intro": "Collez ceci dans votre navigateur. Pas de clé ni d’inscription nécessaires.",
   "items": [
    {
     "head": "Cherchez",
     "body": "“login” : le nom d’utilisateur du compte de démo de GitHub."
    },
    {
     "head": "Ensuite",
     "body": "Remplacez octocat par un autre nom d’utilisateur GitHub et comparez."
    },
    {
     "head": "Ce que vous venez de faire",
     "body": "Une requête GET, avec une réponse en JSON et un statut 200."
    }
   ]
  }
 },
 "api-12": {
  "src": "ac2fee68ada7a646",
  "fr": {
   "title": "Façons d’appeler une API",
   "tag": "12 LES OUTILS",
   "deck": "Les API expliquées",
   "items": [
    {
     "head": "Navigateur",
     "body": "Parfait pour les requêtes GET simples."
    },
    {
     "head": "Postman ou équivalent",
     "body": "Des applis pour construire des requêtes avec en-têtes et corps."
    },
    {
     "head": "curl",
     "body": "Une commande de terminal pour des tests rapides."
    },
    {
     "head": "Nœud HTTP Request de n8n",
     "body": "Appelez n’importe quelle API dans un workflow automatisé."
    }
   ],
   "note": "La documentation montre souvent une commande curl toute prête que vous pouvez copier."
  }
 },
 "api-13": {
  "src": "177752d03f6046a4",
  "fr": {
   "title": "Erreurs de débutant",
   "tag": "13 À ÉVITER",
   "deck": "Les API expliquées",
   "items": [
    {
     "head": "Mauvaise méthode",
     "body": "Utiliser GET alors que la documentation dit POST."
    },
    {
     "head": "En-tête manquant",
     "body": "Oublier Content-Type ou Authorization."
    },
    {
     "head": "Ignorer le statut",
     "body": "Vérifiez toujours le code avant de lire les données."
    },
    {
     "head": "Clés exposées",
     "body": "Publier des secrets en public."
    }
   ]
  }
 },
 "api-14": {
  "src": "d7b800f685c57bac",
  "fr": {
   "title": "Tout en bref",
   "tag": "14 EN RÉSUMÉ",
   "deck": "Les API expliquées",
   "items": [
    {
     "head": "1",
     "body": "Une API permet à une appli d’en demander quelque chose à une autre."
    },
    {
     "head": "2",
     "body": "Une requête comporte une URL, une méthode, des en-têtes et parfois un corps."
    },
    {
     "head": "3",
     "body": "La réponse comporte un code de statut et, en général, du JSON."
    },
    {
     "head": "4",
     "body": "Les clés prouvent qui vous êtes. Gardez-les privées."
    }
   ],
   "note": "Essayez une nouvelle API cette semaine et lisez sa documentation."
  }
 },
 "api-15": {
  "src": "2e19f019c0216302",
  "fr": {
   "title": "Avez-vous bien compris ?",
   "tag": "15 PETIT QUIZ",
   "deck": "Les API expliquées",
   "items": [
    {
     "head": "1",
     "body": "Quelle méthode lit des données ?"
    },
    {
     "head": "2",
     "body": "Que signifie 404 ?"
    },
    {
     "head": "3",
     "body": "Que commence le ? dans une URL ?"
    },
    {
     "head": "4",
     "body": "Où les clés d’API ne doivent-elles jamais apparaître ?"
    }
   ]
  }
 }
};
