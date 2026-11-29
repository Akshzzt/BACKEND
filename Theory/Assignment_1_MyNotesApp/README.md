# Assignment 1 — My Notes App (Web Storage & JSON)

**Student Name:** Akshat Purohit  
**SAP / Roll No:** 590014647  
**Course:** Backend Development (Theory — Unit 1: LocalStorage, SessionStorage & JSON)  
**Reference Task:** [Unit 1 / L07 LocalStorage, SessionStorage and JSON](https://upessocs.github.io/Lectures/Backend%20Development/Theory/Unit%201/L07%20LocalStorage%20SessionStorage%20and%20JSON/)  
**Live Application:** [`index.html`](index.html)

---

## 1. Objective & Overview

The objective of Assignment 1 is to build a client-side **Notes / To-Do Application** using pure HTML5, CSS3, and vanilla JavaScript, demonstrating:
1. **HTML5 Web Storage API (`localStorage`)**: Persisting structured notes across page reloads and browser sessions without a backend database.
2. **JSON Serialization & Deserialization (`JSON.stringify()` & `JSON.parse()`)**: Converting in-memory JavaScript arrays of note objects into JSON strings for storage and safely reconstructing them on load.
3. **Full CRUD Lifecycle & Search**: Creating, reading, updating, deleting, completing, and filtering notes directly in the DOM.

---

## 2. Implemented Features

### Core CRUD & Persistence
- **Create Note:** Enter a title and note body with validation preventing empty submissions.
- **Read / Display Notes:** Automatically loads saved notes from `localStorage` on `window.onload` and displays them in a responsive card grid along with a live note counter (`noteCount`).
- **Update / Edit Note:** Clicking **Edit** populates the form with the selected note's title and text, switches the submit button to **Update Note**, reveals a **Cancel** button, and updates `updatedAt`.
- **Delete Note:** Clicking **Delete** prompts for confirmation (`confirm()`), removes the note by ID, updates `localStorage`, and resets the edit form if that note was currently being edited.
- **Persistent Storage:** All changes immediately sync to `localStorage` under the key `"notes"`.

### Additional Features
- **Real-Time Search:** Instant case-insensitive filtering across both note titles and note content (`oninput="renderNotes()"`).
- **Completion Toggle:** Clicking **Complete / Undo** toggles `note.completed`, updating the card visual state (strikethrough text and green accent border) and recording `updatedAt`.
- **Safe DOM Rendering:** Renders user-provided text using `textContent` rather than `innerHTML` to prevent HTML/script injection.
- **Corrupt Storage Guard:** Wraps `JSON.parse()` in a `try/catch` block and verifies `Array.isArray(notes)` so malformed storage data fails gracefully.

---

## 3. Data Schema & Core Mechanics

### Note Object Schema
```javascript
const newNote = {
  id: Date.now() + Math.random(),
  title: "Backend Viva Prep",
  text: "Revise PostgreSQL jsonb operators: ->, ->>, and @>",
  completed: false,
  createdAt: "2026-11-26T04:20:00.000Z",
  updatedAt: null
};
```

### Storage Helpers (`localStorage` + JSON)
```javascript
const STORAGE_KEY = "notes";

function getNotes() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const notes = JSON.parse(raw);
    return Array.isArray(notes) ? notes : [];
  } catch (error) {
    console.error("Unable to read saved notes:", error);
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}
```

---

## 4. How to Run & Verify

1. Open [`Theory/Assignment_1_MyNotesApp/index.html`](index.html) in any modern web browser.
2. Add a few notes using the **Create a New Note** form.
3. Test **Edit**, **Complete / Undo**, **Delete**, and the **Search** input bar.
4. Reload the page (`F5` / `Ctrl + R`) to verify all notes remain persisted.
5. Open Browser DevTools (`F12` -> **Application** -> **Local Storage**) and inspect the `"notes"` key to see the serialized JSON array.
