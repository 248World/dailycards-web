// Interface translations. The English sentence is the key, so a missing translation simply shows English.
// Only the interface is translated. Lessons, course titles and cards are content and stay in the language they were written in.
export type Lang = 'en' | 'fr';
export const LANGS: { id: Lang; label: string; short: string }[] = [{ id: 'en', label: 'English', short: 'EN' }, { id: 'fr', label: 'Français', short: 'FR' }];
export const LANG_COOKIE = 'dc_lang';
export const asLang = (v: unknown): Lang => (v === 'fr' ? 'fr' : 'en');

const fr: Record<string, string> = {
  // header, menu, footer
  'Learn': 'Apprendre', 'Daily Cards': 'Cartes du jour', 'Card of the Day': 'Carte du jour', 'Card closed. Nice work.': 'Carte fermée. Beau travail.', 'Reopen card': 'Rouvrir la carte', 'Finished reading?': 'Lecture terminée ?', 'Close card': 'Fermer la carte', 'Sign in': 'Se connecter', 'Free Learner': 'Apprenant libre',
  'Open menu': 'Ouvrir le menu', 'Close menu': 'Fermer le menu', 'Menu': 'Menu', 'Main': 'Principal', 'Dark theme': 'Thème sombre', 'Create account': 'Créer un compte',
  'Language': 'Langue', 'Powered by': 'Propulsé par', 'Profile': 'Profil', 'Footer': 'Pied de page',
  // login
  'Log in': 'Se connecter', 'Sign up': "S'inscrire", 'Close': 'Fermer', 'Log in or sign up': 'Se connecter ou s’inscrire',
  'Ready to start {title}?': 'Prêt à commencer {title} ?', 'Log in, sign up, or continue as a Free Learner. It is free either way.': 'Connectez-vous, inscrivez-vous ou continuez en tant qu’apprenant libre. C’est gratuit dans les deux cas.',
  'Welcome to DailyCards': 'Bienvenue sur DailyCards', 'Create your account': 'Créez votre compte', 'Reset your password': 'Réinitialisez votre mot de passe',
  'Learn and apply each day. Free for everyone.': 'Apprenez et appliquez chaque jour. Gratuit pour tous.', 'Free. Keep your progress on every device.': 'Gratuit. Gardez votre progression sur tous vos appareils.',
  'Enter your email and we will send a reset link.': 'Entrez votre e-mail et nous vous enverrons un lien de réinitialisation.',
  'Register': "S'inscrire", 'Name': 'Nom', 'Email address': 'Adresse e-mail', 'Password': 'Mot de passe', 'At least 10 characters.': 'Au moins 10 caractères.',
  'Send reset link': 'Envoyer le lien', 'Forgot password?': 'Mot de passe oublié ?', 'Back to sign in': 'Retour à la connexion', 'or': 'ou',
  'Continue with Google': 'Continuer avec Google', 'Continue as a Free Learner': 'Continuer en tant qu’apprenant libre',
  'Sign in or create account': 'Se connecter ou créer un compte',
  'If that email has an account, a reset link is on its way.': 'Si cet e-mail a un compte, un lien de réinitialisation est en route.',
  'Something went wrong.': 'Une erreur est survenue.', 'Could not start a free session.': 'Impossible de démarrer une session libre.',
  'Google sign-in is not set up yet.': 'La connexion Google n’est pas encore configurée.', 'Google sign-in expired. Please try again.': 'La connexion Google a expiré. Réessayez.', 'Google sign-in failed. Please try again.': 'La connexion Google a échoué. Réessayez.',
  'Show password': 'Afficher le mot de passe', 'Hide password': 'Masquer le mot de passe',
  // home
  'Welcome back, {name}. ': 'Bon retour, {name}. ',
  'Pick what you want to learn, then work through short lessons at your own pace.': 'Choisissez ce que vous voulez apprendre, puis suivez de courtes leçons à votre rythme.',
  'Search courses': 'Rechercher des cours', 'Search courses or topics': 'Chercher un cours ou un sujet', 'Search': 'Rechercher',
  'Free for everyone': 'Gratuit pour tous', 'No payment, no paywall. Every published course is open.': 'Aucun paiement, aucun mur payant. Chaque cours publié est ouvert.',
  'At your own pace': 'À votre rythme', 'Short lessons you can pause and pick up again on any device.': 'De courtes leçons à mettre en pause et reprendre sur n’importe quel appareil.',
  'Practise for real': 'Pratiquez pour de vrai', 'Write code in the Code Lab and test yourself with assessments.': 'Écrivez du code dans le Code Lab et testez-vous avec des évaluations.',
  '{n} courses': '{n} cours', '{n} course': '{n} cours', 'Browse by category': 'Parcourir par catégorie', 'All categories': 'Toutes les catégories', 'No account needed. Start right away.': 'Aucun compte nécessaire. Commencez tout de suite.', 'Back': 'Retour', 'Start right away as a Free Learner, or log in to keep your progress. It is free either way.': 'Commencez tout de suite en Apprenant libre, ou connectez-vous pour garder votre progression. C’est gratuit dans les deux cas.', 'View profile': 'Voir le profil', 'Welcome': 'Bienvenue', 'All': 'Tout',
  'Continue learning': 'Continuer à apprendre', '{a} of {b} lessons': '{a} leçons sur {b}', ' · Complete': ' · Terminé', 'progress': 'progression',
  'What do you want to learn?': 'Que voulez-vous apprendre ?', 'Technologies': 'Technologies', 'Courses': 'Cours', 'Results for “{q}”': 'Résultats pour « {q} »',
  'No courses match your search.': 'Aucun cours ne correspond à votre recherche.', 'Clear search': 'Effacer la recherche',
  'No courses yet for this selection. More are on the way.': 'Pas encore de cours pour cette sélection. D’autres arrivent.', 'No course yet for {list}. Coming soon.': 'Pas encore de cours pour {list}. Bientôt disponible.',
  'Beginner': 'Débutant', 'Intermediate': 'Intermédiaire', 'Advanced': 'Avancé', 'Start here': 'Commencez ici', 'Build on the basics': 'Allez plus loin', 'Go deeper': 'Approfondir',
  'about {m} min': 'environ {m} min', 'Today’s card': 'Carte du jour', 'Read today’s card': 'Lire la carte du jour', '{n} day streak': 'série de {n} jours', 'Category': 'Catégorie',
  'Web Development': 'Développement web', 'Mobile Development': 'Développement mobile', 'Programming Fundamentals': 'Fondamentaux de la programmation', 'Backend Development': 'Développement backend',
  'Databases': 'Bases de données', 'APIs': 'API', 'Networking': 'Réseaux', 'Cybersecurity': 'Cybersécurité', 'Software Engineering': 'Génie logiciel', 'Artificial Intelligence': 'Intelligence artificielle', 'Data Analytics': 'Analyse de données',
  // cards page
  'One tech card, ': 'Une carte tech, ', 'every day.': 'chaque jour.',
  'Short, plain-language explainers on programming. Read today’s card in a minute, or pick an earlier day.': 'De courtes explications en langage simple sur la programmation. Lisez la carte du jour en une minute, ou choisissez un jour précédent.',
  'Your progress': 'Votre progression', 'day streak': 'jours de série', ' · read one today to keep it': ' · lisez-en une aujourd’hui pour la garder', 'of {n} read': 'sur {n} lues', 'saved': 'enregistrées',
  'No cards yet.': 'Pas encore de cartes.', 'An earlier card': 'Une carte précédente', 'Back to today': 'Retour à aujourd’hui', 'Read ✓': 'Lue ✓', 'Mark as read': 'Marquer comme lue', 'Saved': 'Enregistrée', 'Save': 'Enregistrer',
  'Earlier cards': 'Cartes précédentes', 'Go to a date': 'Aller à une date', '(today)': '(aujourd’hui)', 'Browse earlier cards': 'Parcourir les cartes précédentes', 'Hide earlier cards': 'Masquer les cartes précédentes',
  'Show cards': 'Afficher les cartes', 'Unread': 'Non lues', 'Filter by deck': 'Filtrer par série', 'Read': 'Lue',
  'Nothing saved yet. Open a card and tap Save.': 'Rien d’enregistré. Ouvrez une carte et touchez Enregistrer.', 'You have read everything else.': 'Vous avez tout lu.', 'No other cards.': 'Aucune autre carte.', 'Open card: {title}': 'Ouvrir la carte : {title}',
  // misc
  'Loading DailyCards': 'Chargement de DailyCards', 'Learn and apply each day.': 'Apprenez et appliquez chaque jour.', 'Learn and apply ': 'Apprenez et appliquez ', 'each day.': 'chaque jour.',
};
const dicts: Record<Lang, Record<string, string>> = { en: {}, fr };

export function translate(lang: Lang, key: string, vars?: Record<string, string | number>): string {
  let s = dicts[lang][key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}
