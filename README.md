# usePopcorn 🍿

![App Screenshot](./screenshot.png)  
_Replace `screenshot.png` with an actual screenshot of your app._

A small **React app** for searching movies (OMDb) and tracking watched movies with ratings. Demonstrates **custom hooks**, **effect cleanup**, **localStorage state persistence**, **keyboard shortcuts**, and a reusable **StarRating** component.

---

## 🎬 What it Does

- Search movies from the OMDb API.
- View movie details and rate movies.
- Save watched movies to `localStorage`.
- Keyboard shortcuts:
  - Press `Enter` to focus the search input.
  - Press `Escape` to close movie details.

---

## 🚀 Quick Start

1. Install dependencies:

```bash
npm install
```

2. Run in development:

```bash
npm start
```

## 💡 What I Learned / Showcased

-Building and composing custom hooks for separation of concerns.

-Proper use of useEffect cleanup with AbortController to avoid race conditions.

-Persisting React state to localStorage.

-Controlled inputs and keyboard accessibility.

-Creating a reusable UI component (StarRating) with hover and click interactions.

-Minimal state management patterns in small apps (lifting state, prop callbacks).
