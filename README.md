# 📖 Literature Hangman — *Les Misérables* Edition

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
[![Live Demo](https://img.shields.io/badge/Play_Online-GitHub_Pages-10B981?style=for-the-badge&logo=githubpages&logoColor=white)](https://othmanebahri.github.io/Hangman-Game/)

[🇺🇸 English](#-english) · [🇫🇷 Français](#-français) · [🎮 Live Demo](https://othmanebahri.github.io/Hangman-Game/)

</div>

---

## 🇺🇸 English

### Overview
A lightweight **Single Page Application (SPA)** Hangman game written in pure **Vanilla JavaScript**, HTML5, and CSS3. Instead of relying on a tiny hardcoded word list, the app dynamically fetches, parses, normalizes, and caches vocabulary directly from Victor Hugo's full novel ***Les Misérables*** (`lesmiserables.txt`).

### Key Features
- **Dynamic Corpus Parsing & Caching** — Asynchronous `fetch` + Unicode accent normalization (`NFD`, ligatures `œ`/`æ`) with in-memory caching for instant replays and offline fallback.
- **Animated Inline SVG Gallows** — Crisp, scalable 6-stage hangman illustration with zero external image dependencies.
- **Dual Input Support** — Play via the responsive on-screen virtual keyboard or directly with a physical keyboard (`A`–`Z` and `Enter` to start a new round).
- **Session Score Tracking** — Live remaining attempts indicator and win/loss counters.

### Run Locally

Because `fetch()` requires an HTTP server (browsers restrict local `file://` requests), run a lightweight static server:

```bash
git clone https://github.com/OthmaneBahri/Hangman-Game.git
cd Hangman-Game
python3 -m http.server 8000
# Open http://localhost:8000
```

Or play immediately on **[GitHub Pages](https://othmanebahri.github.io/Hangman-Game/)**.

---

## 🇫🇷 Français

### Présentation
Une **application web (SPA)** du jeu du Pendu développée en **JavaScript natif**, HTML5 et CSS3 sans framework. Au lieu d'une liste fixe de mots, le jeu charge, extrait, normalise et met en cache le vocabulaire directement depuis le texte intégral des ***Misérables*** de Victor Hugo (`lesmiserables.txt`).

### Fonctionnalités Clés
- **Extraction asynchrone & mise en cache** — Lecture via `fetch`, normalisation des accents (`NFD`, ligatures `œ`/`æ`), cache mémoire et liste de secours en cas d'exécution hors ligne.
- **Potence SVG animée** — Dessin vectoriel progressif en 6 étapes sans aucune dépendance image externe.
- **Clavier virtuel + physique** — Jouable au clic/tactile ou directement au clavier (`A`–`Z`, `Entrée` pour rejouer).
- **Suivi de session** — Compteur d'essais restants, victoires et défaites.

### Lancer en local

```bash
git clone https://github.com/OthmaneBahri/Hangman-Game.git
cd Hangman-Game
python3 -m http.server 8000
# Ouvrir http://localhost:8000
```

Ou jouer directement en ligne sur **[GitHub Pages](https://othmanebahri.github.io/Hangman-Game/)**.

---

### Context
- **Date:** February 2024
- **Stack:** HTML5 · CSS3 · Vanilla JavaScript (ES6)
- **License:** [MIT](LICENSE)
