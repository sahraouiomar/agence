# Recherche GitHub : les meilleures applications open source pour apprendre une langue

*Recherche faite le 30/11/2026 avec la recherche GitHub (nombre d'étoiles ★ à cette date).*

## Les projets les plus utiles

| Projet | ★ | Ce qu'il fait de mieux | Ce que nous en avons repris |
|---|---|---|---|
| [ankitects/anki](https://github.com/ankitects/anki) | 33 137 | La référence des cartes mémoire à répétition espacée | Cartes de vocabulaire avec révision au bon moment |
| [ankidroid/Anki-Android](https://github.com/ankidroid/Anki-Android) | 12 365 | Anki sur Android | Révision des mots sur le téléphone |
| [open-spaced-repetition/fsrs4anki](https://github.com/open-spaced-repetition/fsrs4anki) | 4 154 | **FSRS**, l'algorithme de répétition espacée le plus précis aujourd'hui (licence MIT) | **Intégré dans la v4** à la place des intervalles fixes |
| [liou666/polyglot](https://github.com/liou666/polyglot) | 2 587 | Conversation orale avec une IA pour pratiquer une langue | **Chatbot IA** (conversation libre, jeux de rôle, corrections) |
| [baturyilmaz/wordpecker-app](https://github.com/baturyilmaz/wordpecker-app) | 2 299 | Leçons type Duolingo à partir de son propre vocabulaire | Exercices créés à partir de vos mots et de vos textes |
| [LuteOrg/lute-v3](https://github.com/LuteOrg/lute-v3) | 1 629 | « Learning Using Texts » : lire des textes et toucher les mots inconnus (comme LingQ) | Lecteur avec traduction au toucher, import de livres |
| [simjanos-dev/LinguaCafe](https://github.com/simjanos-dev/LinguaCafe) | 1 493 | Lire des livres et des sous-titres dans la langue étrangère | Import EPUB/TXT/PDF, découpage en chapitres |
| [FreeLanguageTools/vocabsieve](https://github.com/FreeLanguageTools/vocabsieve) | 551 | « Sentence mining » : garder les mots dans leur phrase | Chaque mot sauvegardé garde sa phrase d'exemple |
| [subconcept-labs/ulangi](https://github.com/subconcept-labs/ulangi) | 455 | Cartes de vocabulaire + répétition espacée sur mobile | Idem |
| [vikonix/Mimora](https://github.com/vikonix/Mimora) | 39 | Entraîneur de prononciation hors-ligne : répéter une phrase et recevoir une note | Studio de prononciation (écouter → s'enregistrer → comparer → note) |
| [2-3-5-7/SprechMate](https://github.com/2-3-5-7/SprechMate) | 26 | Discuter avec une IA, puis répéter les phrases à voix haute | Les suggestions du chatbot se lisent et se répètent |

## Les meilleures astuces (et comment l'application les applique)

1. **Lire et écouter des textes compris à ~90 %** (méthode LingQ/Lute) : le nouveau mode « 📄 livre » affiche le texte en paragraphes, avec la traduction et un toucher sur chaque mot.
2. **Répétition espacée intelligente (FSRS)** : chaque mot a sa propre « stabilité » en mémoire. Il revient juste avant d'être oublié, au lieu d'intervalles fixes. Résultat : moins de révisions pour le même résultat.
3. **Garder les mots dans leur phrase** : un mot sauvegardé depuis un texte garde la phrase d'origine (meilleure mémorisation).
4. **Parler dès le début avec un partenaire patient** : un chatbot ne juge pas et ne se fatigue pas. Commencez par les **dialogues guidés** (hors-ligne), puis passez à la **conversation IA**.
5. **Corriger sans bloquer la conversation** : le chatbot répond d'abord à votre message, puis montre la forme correcte et une explication courte en arabe.
6. **Shadowing et enregistrement de sa voix** : écouter, répéter, s'enregistrer, comparer. C'est la technique la plus efficace pour la prononciation.
7. **Lire de vrais livres** : quand les textes du programme deviennent faciles, importez un PDF/EPUB ou téléchargez un classique gratuit.
8. **Régularité** : 2 h par jour divisées en petites sessions valent mieux qu'une longue session par semaine.

## Le chatbot de l'application

- **Dialogues guidés (gratuits, hors-ligne)** : 8 situations réelles (café, rencontre, vêtements, chemin, hôtel, médecin, réservation au téléphone, entretien d'embauche). Vous répondez à la voix 🎤 ou par écrit. Le robot comprend les réponses attendues, propose des suggestions 💡 et corrige les erreurs fréquentes des arabophones (« I student » → « I am a student », « I have 25 years » → « I am 25 years old », « she work » → « she works »…). À la fin : un exercice « complète le dialogue ».
- **Conversation IA (optionnelle)** : utilise Claude (Anthropic) avec **votre propre clé API**. L'appel passe par le SDK Java officiel d'Anthropic, avec le modèle `claude-opus-5-5`. La réponse est un JSON structuré : réplique, traduction, correction, explication en arabe et 2 suggestions. Le **repli automatique côté serveur** (`fallbacks: "default"`) est activé : si un filtre de sécurité refuse une réponse, le serveur réessaie sur un modèle adapté. Quatre modes : conversation libre, jeu de rôle (6 scènes), « interroge-moi » et « corrige mon texte ». La clé reste sur le téléphone et chaque message est facturé sur votre compte Anthropic.
