# إنجليزي بالعربي — English for Arabic speakers (Tunisia)

Application Android (APK) pour **comprendre l'anglais** quand on parle **arabe** (pensée pour un utilisateur tunisien).
Interface entièrement en arabe, contenu en anglais, traduction arabe phrase par phrase, et audio à **vitesse réglable**.

📥 **APK prêt à installer : [`apk/EnglishArabi.apk`](apk/EnglishArabi.apk)** (version 5.1, Android 8.0+)

## Nouveautés de la version 5.1 — Parler en lisant

- 🎙️ **Fini la grande fenêtre Google** qui cachait le texte : la reconnaissance vocale fonctionne maintenant **dans l'application** (API `SpeechRecognizer`). Pendant que vous parlez, une petite bande en bas de l'écran affiche un point rouge, le niveau du micro, les mots reconnus en direct et un bouton ⏹. Le texte reste entièrement visible. Cela vaut pour tous les boutons micro : studio, corrections, dialogues, exercices.
- 📖 **Mode « Lire à voix haute »** (bouton jaune « 🎤 اقرأ أنت بصوتك » ou « 📖 اقرأ من هنا بصوتك » sous une phrase) :
  - vous lisez le paragraphe à voix haute, et l'application **suit votre voix mot par mot** : chaque mot prononcé devient vert ;
  - elle passe toute seule à la phrase suivante, même si vous enchaînez plusieurs phrases sans pause ;
  - à la fin : votre score, les mots mal prononcés en rouge et la liste des mots à travailler (avec écoute).

## Nouveautés de la version 5.0 — Toutes les méthodes, adaptées à l'apprenant

- 🧭 **Profil + test de niveau** au premier lancement : objectif, intérêts, temps par jour, façon préférée d'apprendre, puis 16 questions de niveau A1 à B2. Résultat : votre niveau et un **plan personnel**, avec le programme démarré au bon jour.
- 🧠 **Session intelligente quotidienne** (10 min) : vos erreurs passées, vos révisions dues, puis un mélange des 4 compétences. Elle donne plus d'exercices à votre compétence la plus faible et à votre façon préférée.
- Nouveaux exercices générés à partir des textes de votre niveau :
  - 🧩 **Cloze** : la phrase à trou ;
  - 🎧 **« Qu'as-tu entendu ? »** : écouter une phrase et choisir son sens ;
  - ✍️ **traduction inverse** : de l'arabe vers l'anglais, avec correction mot par mot ;
  - 🗣️ **« dis-la »** : prononcer une phrase et recevoir une note.
- 💬 **Sentence mining** : enregistrer des phrases entières pendant la lecture et les réviser à l'écoute (FSRS).
- 🔁 **Révision des erreurs** : chaque mauvaise réponse revient dans la session suivante.
- 🤖 **IA « discute du texte »** : questions de compréhension (méthode TPRS) après chaque lecture. L'IA connaît aussi votre objectif et vos intérêts.
- ⭐ **Points, niveaux, 16 badges** et tableau **📊 Ma progression** avec les 4 compétences.
- 🔔 **Rappel quotidien** à l'heure choisie (notification Android), seulement si vous n'avez pas encore étudié ce jour-là.
- Détails de la recherche : [`docs/RECHERCHE_GITHUB.md`](docs/RECHERCHE_GITHUB.md).

## Nouveautés de la version 4.1 — Mode clair / sombre

- Bouton **☀️ / 🌙 / 🌓** en haut de chaque onglet principal : un toucher passe en mode **clair**, puis **sombre**, puis **automatique** (suit le réglage jour/nuit du téléphone).
- Dans la lecture, le bouton **Aa** ouvre un menu d'affichage : mode clair/sombre, taille du texte (jusqu'à « très grand ») et affichage phrase par phrase ou page de livre.
- Dans les Paramètres, le choix du thème est en premier, avec un aperçu de chaque mode.
- Les barres du téléphone (barre d'état en haut et barre de navigation en bas) changent aussi de couleur. Le choix est mémorisé, donc l'application démarre directement dans le bon mode, sans flash blanc la nuit.
- Contrastes vérifiés en mode sombre sur tous les écrans.

## Nouveautés de la version 4.0

- 🐞 **Lecture corrigée** : sur les petits écrans, le texte était caché derrière le lecteur audio et le plan de leçon. Maintenant le texte prend tout l'écran : menu du bas masqué pendant la lecture, lecteur sur une seule ligne (les vitesses s'ouvrent avec le bouton « 0.8× »), plan de leçon sur une ligne. Nouveau **mode livre 📄** : le texte en paragraphes continus, avec la traduction sous chaque paragraphe et « ▶ lire à partir d'ici » au toucher d'un mot.
- 💬 **Chatbot** (onglet « تدرّب ») :
  - **Dialogues guidés** hors-ligne : 8 situations, réponse à la voix ou par écrit, suggestions, correction automatique des erreurs fréquentes, score, puis exercice « complète le dialogue ».
  - **Conversation IA** (optionnelle, avec votre clé API Anthropic) : conversation libre, jeux de rôle, quiz, correction de vos textes ; chaque réponse contient une traduction, une correction expliquée en arabe et des suggestions.
- 🧠 **Répétition espacée FSRS** (l'algorithme d'Anki moderne) à la place des intervalles fixes.
- 📄 **Import PDF** (pdf.js), EPUB reconnu même sans extension, fichiers texte non UTF-8 décodés correctement.
- 🔎 Recherche GitHub et meilleures astuces : voir [`docs/RECHERCHE_GITHUB.md`](docs/RECHERCHE_GITHUB.md).

## Nouveautés de la version 3.0 — « Les bases » (الأساسيات)

Nouvel onglet **الأساسيات** pour partir de zéro et améliorer la prononciation :

- 🔤 **L'alphabet A–Z** : pour chaque lettre, son **nom** (A = « إيه », E = « إي », I = « آي »…) écrit en arabe et en API, le(s) **son(s)** qu'elle produit dans les mots expliqués en arabe, 3 mots d'exemple avec audio normal/lent, et une phrase à prononcer avec correction. Les voyelles et les sons absents de l'arabe (P, V) sont signalés. Écoute de tout l'alphabet, **quiz des lettres** (lettres faciles à confondre : A/E/I, B/P/V, G/J…), **jeu d'épellation** (on entend C-A-T, on écrit le mot) et **épeler son nom** (« How do you spell your name? »).
- 🗣️ **Les sons difficiles pour les arabophones** (12 leçons) : P/B, V/F, ship/sheep, bed/bad, cup/cap, le « e magique » (cap/cape), TH (ث et ذ), CH/SH, W/V, les 3 prononciations de **-ed**, et les **lettres muettes**. Chaque leçon : explication en arabe + astuce, paires de mots à comparer (⇄), **quiz d'écoute** et **exercice de prononciation** avec reconnaissance vocale (« j'ai entendu *bin* au lieu de *pin* »).
- 📘 **Grammaire de base** (12 leçons) : to be, have / there is, a / an / the, présent simple, présent continu, questions, passé simple, futur, can / must / should, in / on / at, possessifs, comparatifs. Chaque leçon : explication courte en arabe, formule, 8 exemples audio, **erreurs fréquentes des arabophones**, quiz à trous, et pratique orale des exemples dans le studio de prononciation.
- 📅 Chaque jour du programme de 30 jours propose aussi une « **base du jour** » (lettres, son ou règle).

## Nouveautés de la version 2.0

- 📅 **Programme de 30 jours, 2 heures par jour** : un nouveau texte chaque jour (30 textes, 150 paragraphes, 532 phrases traduites), du niveau A1 au B2, avec 8 tâches quotidiennes (= 120 min) qui se cochent automatiquement, et un **chronomètre du temps d'étude** (objectif 30 min à 2 h, graphique des 7 derniers jours).
- 📚 **« Mes livres »** : une zone pour ajouter ses propres livres : coller un texte, **importer un fichier TXT ou EPUB**, ou **télécharger 24 romans classiques gratuits** (Project Gutenberg : Fables d'Ésope, Alice, Les Mille et Une Nuits, Sherlock Holmes…). Chaque livre est découpé en chapitres d'environ 10 minutes, avec audio à vitesse réglable et traduction arabe phrase par phrase.
- 🎤 **Studio de prononciation** : pour chaque phrase, écouter (normal, lent, ×3), **s'enregistrer**, **comparer** (le modèle puis sa propre voix), puis **se faire corriger** : score en %, mots corrects en vert, mots à retravailler en rouge, et écoute lente des mots manqués. Disponible pour tous les textes, y compris vos livres.

> Installation : copier l'APK sur le téléphone → l'ouvrir → autoriser « Installer des applications inconnues ».
> L'APK est signé avec une clé de développement (pas encore publié sur le Play Store).

---

## Fonctionnalités

| Module | Ce qu'il fait |
|---|---|
| 📖 **Bibliothèque** | 12 textes gradués A1 → B2 (145 phrases) (histoires tunisiennes : Tunis, le marché, Sidi Bou Said, fables d'Ésope, entretien d'embauche, voyage en avion, phrases utiles…). Chaque phrase a sa traduction arabe. |
| 🎧 **Lecteur audio** | Lecture du texte complet ou phrase par phrase, **surlignage mot par mot (karaoké)**, vitesses **0.5× / 0.75× / 1× / 1.25× / 1.5×** + curseur fin 0.3×–2×, répétition d'une phrase en boucle, mode « pause pour répéter » (shadowing). |
| 👆 **Toucher un mot** | Traduction arabe instantanée (dictionnaire intégré + traduction sur l'appareil), écoute normale / lente 🐢, écoute en arabe, ajout à « mes mots ». |
| 🌐 **Traduction** | Anglais ⇄ arabe de n'importe quel texte, **hors-ligne** après un premier téléchargement (Google ML Kit, ~30 Mo). |
| 📝 **Mes textes** | Coller n'importe quel texte anglais (chapitre de livre, article, chanson) → il devient une leçon avec audio et traduction. |
| 🗂️ **Vocabulaire** | ~295 mots en 17 thèmes (+ un dictionnaire de ~290 mots pour le clic-traduction) (famille, nourriture, travail, voyage, santé…) avec exemples audio. |
| 🃏 **Cartes (répétition espacée)** | Système Leitner : un mot revient après 1, 2, 4, 8, 16… jours, juste avant qu'on l'oublie. |
| 🎯 **Exercices** | Quiz d'écoute, quiz de sens (EN→AR et AR→EN), **dictée** avec correction mot par mot, **remettre la phrase dans l'ordre**, **prononciation** avec reconnaissance vocale et score en %. |
| 🔤 **Les bases** | Alphabet (nom + son de chaque lettre, épellation), 12 leçons de sons difficiles (P/B, V/F, i/ee, th, -ed…), 12 leçons de grammaire de base, avec quiz et prononciation corrigée. |
| 📅 **Programme 30 jours** | 30 textes progressifs, 8 tâches/jour (écoute lente, lecture, shadowing, écoute normale, révision de la veille, vocabulaire, dictée, lecture libre) = 2 h. |
| 📚 **Mes livres** | Coller un texte, importer TXT/EPUB, 24 classiques gratuits à télécharger ; découpage automatique en chapitres. |
| 🎤 **Studio de prononciation** | Écouter → s'enregistrer → comparer → correction mot par mot. |
| 🔥 **Motivation** | Série de jours, chronomètre du temps d'étude, objectif journalier, plan de leçon guidé en 4 étapes. |

---

## Applications étudiées (exemples)

| Application | Point fort retenu | Limite |
|---|---|---|
| **Beelinguapp** | Texte original et traduction côte à côte, audio « karaoké » synchronisé | Pas d'exercices de parole ni d'écriture |
| **LingQ** | Toucher un mot pour le traduire et le sauvegarder ; importer ses propres textes | Payant, interface complexe |
| **Readlang** | Traduction au clic sur n'importe quel texte | Surtout navigateur |
| **Anki** | Répétition espacée très efficace | Pas de contenu, pas d'audio intégré |
| **Duolingo** | Habitudes quotidiennes (séries, objectifs) | Peu de textes longs et réels |
| **ELSA Speak** | Score de prononciation | Uniquement la prononciation |

**Notre application combine** : textes bilingues + audio karaoké (Beelinguapp) · clic-traduction + import de textes (LingQ/Readlang) · cartes à répétition espacée (Anki) · série/objectif (Duolingo) · score de prononciation (ELSA), avec une **interface arabe** et des contenus **proches de la vie tunisienne**.

## La meilleure méthode (intégrée dans l'application)

1. **Input compréhensible** : lire/écouter des textes compris à ~90 %, avec quelques mots nouveaux → les niveaux A1–B2 et la traduction arabe le permettent.
2. **Écoute lente puis normale** : ralentir l'audio (0.6×) réduit la surcharge cognitive au début ; on remonte à 1× quand le texte est compris.
3. **Shadowing** (répéter juste après le locuteur) : c'est la technique la mieux soutenue par la recherche pour la prononciation et la fluidité, surtout **après** avoir compris le texte → bouton « pause » et 🎤.
4. **Répétition espacée** pour le vocabulaire : réviser à intervalles croissants (1 j, 2 j, 4 j, 1 sem…).
5. **Production active** : dictée et phrases à remettre dans l'ordre pour fixer l'orthographe et la grammaire.
6. **Régularité** : 15–20 minutes par jour valent mieux que 3 heures une fois par semaine.

**Routine quotidienne proposée (≈ 20 min)** : 🎧 écoute lente sans traduction → 📖 lecture avec traduction et mots sauvegardés → 🗣️ shadowing → 🚀 écoute à vitesse normale → 🃏 révision des cartes → ✍️ un exercice.

---

## Architecture technique

- **Android natif (Kotlin)** : `app/src/main/java/tn/englishapp/MainActivity.kt`
  - `TextToSpeech` Android : anglais US/UK et arabe, vitesse réglable, événements mot par mot (`onRangeStart`) pour le karaoké.
  - **Google ML Kit Translate** : traduction EN⇄AR sur l'appareil (repli en ligne MyMemory si indisponible).
  - `RecognizerIntent` : reconnaissance vocale pour l'exercice de prononciation.
  - Téléchargement des livres (Project Gutenberg + miroirs) côté natif, sélecteur de fichiers et autorisation micro pour l'enregistrement.
- **Interface** : HTML/CSS/JS dans `app/src/main/assets/www/` (servie via `WebViewAssetLoader`), RTL arabe, mode sombre.
  - Contenu : `data/books.js` (textes), `data/program1-3.js` (programme 30 jours), `data/classics.js` (catalogue de classiques), `data/basics.js` (alphabet, sons, grammaire) et `data/words.js` (vocabulaire + dictionnaire).
  - Les livres ajoutés par l'utilisateur sont stockés dans IndexedDB ; l'EPUB est lu avec JSZip (licence MIT) et le PDF avec pdf.js (Mozilla, licence Apache-2.0), tous deux inclus dans `vendor/`.
  - `data/dialogues.js` : dialogues guidés + règles de correction des erreurs fréquentes.
- **Conversation IA** : `TutorClient.kt` appelle l'API Claude avec le SDK Java officiel (`com.anthropic:anthropic-java`), modèle `claude-opus-5-5`, sortie JSON structurée, repli serveur `fallbacks: "default"`. Testé par `app/src/test/.../TutorClientTest.kt` contre un faux serveur local (`./gradlew testReleaseUnitTest`).
- Données utilisateur (mots, progression) stockées localement sur le téléphone.

## Compiler

```bash
./gradlew assembleRelease          # → app/build/outputs/apk/release/app-release.apk
```
Le workflow GitHub Actions `.github/workflows/build-apk.yml` compile aussi l'APK à chaque push (onglet *Actions* → artefact `EnglishArabi-apk`).

Pour tester l'interface dans un navigateur : ouvrir `app/src/main/assets/www/index.html` (voix du navigateur si disponible).

## Pistes d'amélioration

- Enregistrer des voix humaines (MP3) pour les textes principaux.
- Ajouter plus de livres (domaine public : Ésope, contes) et des niveaux B2/C1.
- Notes en darija tunisienne pour les faux-amis et la prononciation.
- Publication sur le Play Store avec une clé de signature dédiée.
