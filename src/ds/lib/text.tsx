'use client'
import { createContext, useContext, type AnchorHTMLAttributes, type ComponentType } from 'react'

export const en = {
  loading: 'Loading',
  retry: 'Try again',
  empty: 'Nothing here yet',
  failed: 'This did not load',
  optional: 'optional',
  checking: 'Checking',
  close: 'Close', cancel: 'Cancel', confirm: 'Confirm', more: 'More', back: 'Back', next: 'Next', previous: 'Previous',
  copy: 'Copy', copied: 'Copied', notCopied: 'Not copied', clear: 'Clear', remove: 'Remove', open: 'Open', search: 'Search', noResult: 'No result', menu: 'Menu',
  show: 'Show', hide: 'Hide', increase: 'Increase', decrease: 'Decrease', selectAll: 'Select all', selected: 'selected', choose: 'Choose',
  notifications: 'Notifications', zoomIn: 'Zoom in', zoomOut: 'Zoom out', of: 'of', page: 'Page', rows: 'Rows', skip: 'Skip to content', action: 'Always at hand',
  saving: 'Saving', saved: 'Saved', unsaved: 'Unsaved changes', saveFailed: 'Not saved',
  fixErrors: (n: number) => (n === 1 ? 'Fix 1 field to continue' : `Fix ${n} fields to continue`),
  dropFile: 'Drop a file here, or choose one', dropFiles: 'Drop files here, or choose them', chooseFile: 'Choose a file', chooseFiles: 'Choose files', uploading: 'Uploading',
  required: 'This field is needed.', badAddress: 'This address is not complete.', colon: ':', toReview: 'To review', noCard: 'No card to review', cardKeys: 'The keys 1, 2 and 3 do the same.',
  today: 'Today', done: 'Done', current: 'Current', todo: 'To do', step: 'Step', details: 'Details',
  send: 'Send', stop: 'Stop', speak: 'Speak', attach: 'Attach a file', allow: 'Allow', deny: 'Do not allow', source: 'Source', sources: 'Sources', you: 'You',
  working: 'Working', finished: 'Finished', waiting: 'Waiting for you', other: 'Other', total: 'Total', table: 'Show as a table', chart: 'Show as a chart',
  onThisPage: 'On this page', slide: 'Slide', results: 'Results', resize: 'Resize', expand: 'Expand', collapse: 'Collapse', newTab: 'opens in a new tab',
  start: 'Start', end: 'End', time: 'Time', pickDate: 'Pick a date', pickPeriod: 'Pick a period', stars: (n: number, max: number) => `${n} out of ${max}`,
  lastDays: (n: number) => `Last ${n} days`, thisWeek: 'This week', thisMonth: 'This month', lastMonth: 'Last month', thisYear: 'This year', nextMonth: 'Next month', previousMonth: 'Previous month', month: 'Month', year: 'Year',
  copyCode: 'Copy the code', required_: 'required', byDefault: 'Default', linkTo: (s: string) => `Link to “${s}”`,
  searchDocs: 'Search the documentation', noResultFor: (q: string) => `Nothing about “${q}”`, otherWords: 'Try another word, or a shorter one.', updated: 'Updated', editPage: 'Correct this page', pages_: 'Pages', keysMove: 'to choose', keysOpen: 'to open', badFormula: 'This formula cannot be shown', limit: 'Limit', values: 'Values', open_: 'Open', close_: 'Close', none: 'No value',
  thought: 'Thought', steps: (n: number) => (n === 1 ? '1 step' : `${n} steps`), input: 'Sent', output: 'Received', failed_: 'Failed', allowed: 'Allowed', denied: 'Not allowed', stopped: 'Stopped', mute: 'Mute', unmute: 'Unmute', endCall: 'End', write: 'Write a message', newMessages: 'Go to the latest message', suggestions: 'Suggestions', conversation: 'Conversation', edit: 'Edit', enterToSend: 'Enter to send, Shift and Enter for a new line',
  filters: 'Filters', clearAll: 'Clear all', results_: (n: number) => (n === 1 ? '1 result' : `${n} results`), added: 'added', removed: 'removed', showLines: (n: number) => (n === 1 ? 'Show 1 line' : `Show ${n} lines`),
  allDay: 'All day', addEvent: 'Add an event', noEvent: 'Nothing planned', moreEvents: (n: number) => `${n} more`, events: (n: number) => (n === 0 ? 'nothing planned' : n === 1 ? '1 event' : `${n} events`), previousWeek: 'Previous week', nextWeek: 'Next week', previousDay: 'Previous day', nextDay: 'Next day', now: 'Now',
  moveTime: 'Press Space to pick it up, the arrows to change the time or the day, Space to drop it, Escape to cancel. Press Enter to open it.',
  run: 'Run', running: 'Running', runKeys: 'Control and Enter runs the code.', leaveEditor: 'Tab adds a space at the start of the line. To leave the editor, press Escape, then Tab.', testsPass: (n: number, all: number) => (n === all ? (all === 1 ? 'The test passes' : `All ${all} tests pass`) : `${n} of ${all} tests pass`), gotWant: (got: string, want: string) => `got ${got}, want ${want}`, printed: 'Printed', noOutput: 'It ran and printed nothing', stoppedOn: 'It stopped on an error',
  kinds: { note: 'Note', tip: 'Tip', definition: 'Definition', example: 'Example', warning: 'Careful', key: 'To keep' }, lessons: 'Lessons', locked: 'Opens later', hint: 'Hint', nextHint: 'Another hint', showAnswer: 'Show the answer', hideAnswer: 'Hide the answer',
  question: 'Question', several: 'Several answers are right.', check: 'Check', right: 'Right', wrong: 'Not quite', rightOne: 'Right answer', yourAnswer: 'Your answer', seeScore: 'See the result', score: (n: number, all: number) => `${n} right out of ${all}`, cardsLeft: (n: number) => (n === 1 ? '1 card left' : `${n} cards left`), cardsDone: (n: number) => (n === 1 ? '1 card reviewed' : `${n} cards reviewed`), grades: { again: 'Again', good: 'Good', easy: 'Easy' },
  play: 'Play', chapters: 'Chapters', nextChapter: 'Next chapter', timeLeft: (t: string) => `${t} left`, position: 'Position', speed: 'Speed', forward: (n: number) => `${n} seconds forward`, backward: (n: number) => `${n} seconds back`, soundOn: 'Turn the sound on', soundOff: 'Turn the sound off', wordsOn: 'Show the captions', wordsOff: 'Hide the captions', fullScreen: 'Full screen', leaveFull: 'Leave full screen',
  voiceMessage: 'Voice message', record: 'Record', recording: 'Recording', throwAway: 'Delete the recording', micDenied: 'The browser blocks the microphone. Allow it in the settings of the page.', micNone: 'No microphone was found.',
  unread: (n: number) => (n === 1 ? '1 new message' : `${n} new messages`), online: 'online', muted: 'Silent', typing: 'Writing…', isTyping: (names: string[]) => (names.length === 1 ? `${names[0]} is writing` : names.length === 2 ? `${names[0]} and ${names[1]} are writing` : 'Several people are writing'), noMessage: 'No message yet', olderMessages: 'Show older messages', notSent: 'Not sent', sending: 'sending', read: 'read',
  reactions: 'Reactions', react: 'React', reply: 'Reply', addComment: 'Add a comment', noComment: 'No comment yet', notRead: 'not read', readAll: 'Mark all as read', noNotice: 'Nothing new',
  parts: { added: 'Added', changed: 'Changed', fixed: 'Fixed', removed: 'Removed' }, toDo: 'What you have to do',
  payEvery: 'How often you pay', byMonth: 'Monthly', byYear: 'Yearly', aMonth: 'a month', aYear: 'a year', overYear: (sum: string) => `${sum} over twelve months`, yearSaves: (sum: string) => `${sum} less than month by month`, onQuote: 'On request', yourPlan: 'Your plan', plan: 'Plan', allOf: (name: string) => `Everything in ${name}, and:`, included: 'Included', notIncluded: 'Not included',
  priceFrom: 'from', totalSoFar: 'Total so far', priceNow: 'now', priceWas: 'before', free: 'Free', sold: 'Sold', soldOut: 'out of stock', keep: 'Keep', pictures: 'Pictures', picture: 'Picture', emptyCart: 'The cart is empty', count: 'Quantity', summary: 'Summary', payment: 'Payment', payFailed: 'The payment did not go through',
  format: 'Format', done_: 'Save', write_: { title: 'Title', subtitle: 'Small title', bold: 'Bold', italic: 'Italic', strike: 'Strike through', code: 'Code', link: 'Link', list: 'List', numbers: 'Numbered list', quote: 'Quote', block: 'Block of code', line: 'Line', undo: 'Undo', redo: 'Redo', address: 'Address of the link' },
  tomorrow: 'Tomorrow', yesterday: 'Yesterday', late: 'Late', addTask: 'Add a task', nDone: (n: number) => `${n} done`, inARow: (n: number) => (n === 1 ? '1 day in a row' : `${n} days in a row`), notDone: 'not done', begin: 'Start', pause: 'Pause', resume: 'Resume', reset: 'Start again', timeUp: 'Time is up',
  move: 'Move', add: 'Add', moveUp: 'Move up', moveDown: 'Move down', moveTo: 'Move to',
  drag: {
    help: 'Press Space to pick it up, the arrows to move it, Space to drop it, Escape to cancel. Press Enter for the list of moves.',
    picked: (name: string) => `${name} picked up.`, over: (name: string, at: number, list?: string) => `${name}, position ${at}${list ? ` in ${list}` : ''}.`,
    dropped: (name: string, at: number, list?: string) => `${name} dropped at position ${at}${list ? ` in ${list}` : ''}.`, canceled: (name: string) => `${name} is back where it was.`,
  },
  from: 'from', to: 'to', high: 'High', low: 'Low', last: 'Last',
  sorted: { ascending: 'sorted ascending', descending: 'sorted descending' },
  face: { idle: 'ready', listening: 'listening', thinking: 'thinking', speaking: 'speaking', attention: 'needs you', error: 'has a problem', off: 'off' },
}
type Text = typeof en
export const fr: Text = {
  loading: 'Chargement',
  retry: 'Réessayer',
  empty: 'Rien ici pour le moment',
  failed: 'Le chargement a échoué',
  optional: 'facultatif',
  checking: 'Vérification',
  close: 'Fermer', cancel: 'Annuler', confirm: 'Confirmer', more: 'Plus', back: 'Retour', next: 'Suivant', previous: 'Précédent',
  copy: 'Copier', copied: 'Copié', notCopied: 'Pas copié', clear: 'Effacer', remove: 'Retirer', open: 'Ouvrir', search: 'Rechercher', noResult: 'Aucun résultat', menu: 'Menu',
  show: 'Afficher', hide: 'Masquer', increase: 'Augmenter', decrease: 'Diminuer', selectAll: 'Tout sélectionner', selected: 'sélectionnés', choose: 'Choisir',
  notifications: 'Notifications', zoomIn: 'Agrandir', zoomOut: 'Réduire', of: 'sur', page: 'Page', rows: 'Lignes', skip: 'Aller au contenu', action: 'À portée de main',
  saving: 'Enregistrement', saved: 'Enregistré', unsaved: 'Modifications non enregistrées', saveFailed: 'Non enregistré',
  fixErrors: (n) => (n === 1 ? 'Corrigez 1 champ pour continuer' : `Corrigez ${n} champs pour continuer`),
  dropFile: 'Déposez un fichier ici, ou choisissez-en un', dropFiles: 'Déposez des fichiers ici, ou choisissez-les', chooseFile: 'Choisir un fichier', chooseFiles: 'Choisir des fichiers', uploading: 'Envoi',
  required: 'Ce champ est nécessaire.', badAddress: 'Cette adresse n’est pas complète.', colon: '\u00a0:', toReview: 'À revoir', noCard: 'Aucune carte à revoir', cardKeys: 'Les touches 1, 2 et 3 font la même chose.',
  today: "Aujourd'hui", done: 'Terminé', current: 'En cours', todo: 'À faire', step: 'Étape', details: 'Détails',
  send: 'Envoyer', stop: 'Arrêter', speak: 'Parler', attach: 'Joindre un fichier', allow: 'Autoriser', deny: 'Refuser', source: 'Source', sources: 'Sources', you: 'Vous',
  working: 'En cours', finished: 'Terminé', waiting: 'Vous attend', other: 'Autres', total: 'Total', table: 'Voir en tableau', chart: 'Voir en graphique',
  onThisPage: 'Sur cette page', slide: 'Vue', results: 'Résultats', resize: 'Redimensionner', expand: 'Déplier', collapse: 'Replier', newTab: 'nouvel onglet',
  start: 'Début', end: 'Fin', time: 'Heure', pickDate: 'Choisir une date', pickPeriod: 'Choisir une période', stars: (n, max) => `${n} sur ${max}`,
  lastDays: (n) => `${n} derniers jours`, thisWeek: 'Cette semaine', thisMonth: 'Ce mois-ci', lastMonth: 'Le mois dernier', thisYear: 'Cette année', nextMonth: 'Mois suivant', previousMonth: 'Mois précédent', month: 'Mois', year: 'Année',
  copyCode: 'Copier le code', required_: 'obligatoire', byDefault: 'Par défaut', linkTo: (s) => `Lien vers « ${s} »`,
  searchDocs: 'Chercher dans la documentation', noResultFor: (q) => `Rien sur « ${q} »`, otherWords: 'Essayez un autre mot, ou un mot plus court.', updated: 'Mis à jour le', editPage: 'Corriger cette page', pages_: 'Pages', keysMove: 'pour choisir', keysOpen: 'pour ouvrir', badFormula: 'Cette formule ne peut pas être affichée', limit: 'Limite', values: 'Valeurs', open_: 'Ouverture', close_: 'Clôture', none: 'Aucune valeur',
  thought: 'Réflexion', steps: (n) => (n === 1 ? '1 étape' : `${n} étapes`), input: 'Envoyé', output: 'Reçu', failed_: 'Échec', allowed: 'Autorisé', denied: 'Refusé', stopped: 'Arrêté', mute: 'Couper le micro', unmute: 'Rétablir le micro', endCall: 'Terminer', write: 'Écrire un message', newMessages: 'Aller au dernier message', suggestions: 'Suggestions', conversation: 'Conversation', edit: 'Modifier', enterToSend: 'Entrée pour envoyer, Maj et Entrée pour aller à la ligne',
  filters: 'Filtres', clearAll: 'Tout effacer', results_: (n) => (n < 2 ? `${n} résultat` : `${n} résultats`), added: 'ajouté', removed: 'retiré', showLines: (n) => (n === 1 ? 'Afficher 1 ligne' : `Afficher ${n} lignes`),
  allDay: 'Journée', addEvent: 'Ajouter un événement', noEvent: 'Rien de prévu', moreEvents: (n) => `${n} de plus`, events: (n) => (n === 0 ? 'rien de prévu' : n === 1 ? '1 événement' : `${n} événements`), previousWeek: 'Semaine précédente', nextWeek: 'Semaine suivante', previousDay: 'Jour précédent', nextDay: 'Jour suivant', now: 'Maintenant',
  moveTime: "Espace pour saisir, les flèches pour changer l'heure ou le jour, Espace pour déposer, Échap pour annuler. Entrée pour ouvrir.",
  run: 'Lancer', running: 'En cours', runKeys: 'Contrôle et Entrée lance le code.', leaveEditor: "Tab décale la ligne. Pour quitter l'éditeur, appuyez sur Échap, puis sur Tab.", testsPass: (n, all) => (n === all ? (all === 1 ? 'Le test passe' : `Les ${all} tests passent`) : `${n} ${n < 2 ? 'test passe' : 'tests passent'} sur ${all}`), gotWant: (got, want) => `${got} au lieu de ${want}`, printed: 'Affiché', noOutput: "Le code a tourné et n'a rien affiché", stoppedOn: 'Une erreur a arrêté le code',
  kinds: { note: 'Note', tip: 'Conseil', definition: 'Définition', example: 'Exemple', warning: 'Attention', key: 'À retenir' }, lessons: 'Leçons', locked: 'Plus tard', hint: 'Indice', nextHint: 'Un autre indice', showAnswer: 'Voir la réponse', hideAnswer: 'Masquer la réponse',
  question: 'Question', several: 'Plusieurs réponses sont justes.', check: 'Vérifier', right: 'Juste', wrong: 'Pas tout à fait', rightOne: 'Bonne réponse', yourAnswer: 'Votre réponse', seeScore: 'Voir le résultat', score: (n, all) => `${n} juste${n < 2 ? '' : 's'} sur ${all}`, cardsLeft: (n) => (n === 1 ? '1 carte restante' : `${n} cartes restantes`), cardsDone: (n) => (n === 1 ? '1 carte revue' : `${n} cartes revues`), grades: { again: 'À revoir', good: 'Bien', easy: 'Facile' },
  play: 'Lire', chapters: 'Chapitres', nextChapter: 'Chapitre suivant', timeLeft: (t: string) => `encore ${t}`, position: 'Position', speed: 'Vitesse', forward: (n) => `Avancer de ${n} secondes`, backward: (n) => `Reculer de ${n} secondes`, soundOn: 'Remettre le son', soundOff: 'Couper le son', wordsOn: 'Afficher les sous-titres', wordsOff: 'Masquer les sous-titres', fullScreen: 'Plein écran', leaveFull: 'Quitter le plein écran',
  voiceMessage: 'Message vocal', record: 'Enregistrer', recording: 'Enregistrement en cours', throwAway: "Supprimer l'enregistrement", micDenied: 'Le navigateur bloque le micro. Autorisez-le dans les réglages de la page.', micNone: 'Aucun micro trouvé.',
  unread: (n) => (n === 1 ? '1 nouveau message' : `${n} nouveaux messages`), online: 'en ligne', muted: 'Silencieux', typing: 'Écrit…', isTyping: (names) => (names.length === 1 ? `${names[0]} écrit` : names.length === 2 ? `${names[0]} et ${names[1]} écrivent` : 'Plusieurs personnes écrivent'), noMessage: 'Aucun message', olderMessages: 'Voir les messages plus anciens', notSent: 'Non envoyé', sending: 'envoi', read: 'lu',
  reactions: 'Réactions', react: 'Réagir', reply: 'Répondre', addComment: 'Ajouter un commentaire', noComment: 'Aucun commentaire', notRead: 'non lu', readAll: 'Tout marquer comme lu', noNotice: 'Rien de nouveau',
  parts: { added: 'Ajouté', changed: 'Changé', fixed: 'Corrigé', removed: 'Retiré' }, toDo: 'Ce que vous devez faire',
  payEvery: 'Rythme de paiement', byMonth: 'Par mois', byYear: 'Par an', aMonth: 'par mois', aYear: 'par an', overYear: (sum) => `${sum} sur douze mois`, yearSaves: (sum) => `${sum} de moins qu’au mois`, onQuote: 'Sur devis', yourPlan: 'Votre offre', plan: 'Offre', allOf: (name) => `Tout ce qu’a ${name}, et :`, included: 'Compris', notIncluded: 'Non compris',
  priceFrom: 'dès', totalSoFar: 'Total provisoire', priceNow: 'maintenant', priceWas: 'avant', free: 'Gratuit', sold: 'Vendu', soldOut: 'épuisé', keep: 'Garder', pictures: 'Photos', picture: 'Photo', emptyCart: 'Le panier est vide', count: 'Quantité', summary: 'Récapitulatif', payment: 'Paiement', payFailed: "Le paiement n'a pas abouti",
  format: 'Mise en forme', done_: 'Enregistrer', write_: { title: 'Titre', subtitle: 'Petit titre', bold: 'Gras', italic: 'Italique', strike: 'Barré', code: 'Code', link: 'Lien', list: 'Liste', numbers: 'Liste numérotée', quote: 'Citation', block: 'Bloc de code', line: 'Ligne', undo: 'Annuler', redo: 'Rétablir', address: 'Adresse du lien' },
  tomorrow: 'Demain', yesterday: 'Hier', late: 'En retard', addTask: 'Ajouter une tâche', nDone: (n) => (n === 1 ? '1 terminée' : `${n} terminées`), inARow: (n) => (n === 1 ? "1 jour d'affilée" : `${n} jours d'affilée`), notDone: 'pas fait', begin: 'Démarrer', pause: 'Pause', resume: 'Reprendre', reset: 'Recommencer', timeUp: "C'est terminé",
  move: 'Déplacer', add: 'Ajouter', moveUp: 'Monter', moveDown: 'Descendre', moveTo: 'Déplacer vers',
  drag: {
    help: 'Espace pour saisir, les flèches pour déplacer, Espace pour déposer, Échap pour annuler. Entrée pour la liste des déplacements.',
    picked: (name) => `${name} saisi.`, over: (name, at, list) => `${name}, position ${at}${list ? ` dans ${list}` : ''}.`,
    dropped: (name, at, list) => `${name} déposé en position ${at}${list ? ` dans ${list}` : ''}.`, canceled: (name) => `${name} est revenu à sa place.`,
  },
  from: 'de', to: 'à', high: 'Plus haut', low: 'Plus bas', last: 'Dernier',
  sorted: { ascending: 'tri croissant', descending: 'tri décroissant' },
  face: { idle: 'disponible', listening: 'écoute', thinking: 'réfléchit', speaking: 'parle', attention: 'a besoin de vous', error: 'a un problème', off: 'éteint' },
}
export type LinkComponent = ComponentType<AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }>
export const Ctx = createContext<{ text: Text; locale: string; container?: HTMLElement | null; link?: LinkComponent }>({ text: en, locale: 'en-US' })

export const useText = () => useContext(Ctx).text
export const useLocale = () => useContext(Ctx).locale
export const usePortal = () => useContext(Ctx).container ?? undefined
const FILE = /\.(pdf|zip|csv|txt|xml|json|ics|vcf|png|jpe?g|webp|avif|gif|svg|mp[34]|webm|docx?|xlsx?|pptx?|epub)$/i
/** The link of the router for pages of the app, a plain one for the rest: another site, a file such as `/cv.pdf`. */
export function AppLink({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const Router = useContext(Ctx).link
  return Router && /^\/(?!\/)/.test(href) && !FILE.test(href.split(/[?#]/)[0]) ? <Router href={href} {...rest} /> : <a href={href} {...rest} />
}
