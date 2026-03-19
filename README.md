# 📚 EduGhana — Offline E-Learning Platform

> *Design and Implementation of an Offline-Compatible E-Learning Platform for Basic School Students in Rural Ghana*

---

## Overview

EduGhana is a **Progressive Web App (PWA)** that works fully offline using Service Workers. It allows:

- **Students** to browse lessons, read content, and take quizzes — even without internet
- **Teachers** to upload lessons and create quizzes from within the browser
- All data is stored locally using `localStorage` (or synced to a SQLite DB via Flask)

---

## Tech Stack

| Layer        | Technology                             |
|--------------|----------------------------------------|
| Frontend     | HTML5, CSS3 (custom), Vanilla JS (ES6) |
| Offline      | Service Worker + PWA / Web App Manifest |
| Local storage| `localStorage` (SQLite via IndexedDB-ready) |
| Backend      | Python (Flask) + SQLite               |
| Fonts        | Google Fonts (Playfair Display, DM Sans) |

---

## Project Structure

```
elearn/
├── index.html       # Main app (single-page)
├── styles.css       # Full design system
├── app.js           # All app logic (lessons, quizzes, teacher, offline)
├── sw.js            # Service Worker (cache-first offline strategy)
├── manifest.json    # PWA manifest (installable on devices)
├── server.py        # Optional Flask backend (sync to SQLite)
└── README.md
```

---

## Running the App

### Option 1: Open directly in browser (no internet needed after first load)
Just open `index.html` in any modern browser. The Service Worker will cache everything for offline use.

### Option 2: Run with Flask backend
```bash
pip install flask flask-cors
python server.py
```
Then visit: **http://localhost:5000**

---

## Features

### 👨‍🎓 Student Mode
- Dashboard with stats (lessons, quizzes, score)
- Browse lessons by subject (Mathematics, Science, English, Social Studies)
- Full lesson reader with navigation
- Take multiple-choice quizzes with instant feedback
- Progress tracker showing completion per subject
- Full quiz history with scores and dates

### 👩‍🏫 Teacher Mode (switch via ⇄ button)
- Upload lessons (title, subject, grade, content)
- Create quizzes with up to N questions (add as many as needed)
- All content saved to `localStorage` immediately — works offline

### 📶 Offline Support
- Service Worker caches all assets on first load
- Offline banner shows when no internet is detected
- All lesson content, quizzes, and progress saved in `localStorage`
- No payment or login required

---

## Built-in Curriculum

### Lessons (8 pre-loaded)
- Mathematics: Fractions (B5), Addition/Subtraction of Fractions (B6)
- Science: Water Cycle (B5), Photosynthesis (B6)
- English: Parts of Speech (B5), Narrative Essay Writing (B6)
- Social Studies: Ghana's Regions (B5), Ghana's Independence (B6)

### Quizzes (4 pre-loaded)
- Fractions Quiz 1, Water Cycle Quiz, Parts of Speech Quiz, Ghana Independence Quiz

---

## API Endpoints (Flask Backend)

| Method | Endpoint              | Description               |
|--------|-----------------------|---------------------------|
| GET    | `/api/lessons`        | Fetch all lessons          |
| POST   | `/api/lessons`        | Create a new lesson        |
| DELETE | `/api/lessons/:id`    | Delete a lesson            |
| GET    | `/api/quizzes`        | Fetch all quizzes          |
| POST   | `/api/quizzes`        | Create a new quiz          |
| POST   | `/api/results`        | Save a quiz result         |
| GET    | `/api/results/summary`| Class performance summary  |

---

## Research Basis

- **Oxford Business Group (2024)**: EdTech in rural Ghana constrained by internet unavailability
- **Instant Schools Network**: Active in Ghana, already serves learners with offline-friendly content
- **Ghana GALOP Project**: Has distributed laptops to basic schools, providing hardware readiness

---

*Built for Basic School students across rural Ghana. Works on any laptop or shared tablet. No internet required.*
