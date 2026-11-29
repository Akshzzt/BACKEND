# Backend Development — Final Laboratory Report

**Student Name:** Akshat Purohit  
**SAP / Roll No:** 590014647  
**Course:** Backend Development (B.Tech CSE — 5th Semester)  
**Institution:** University of Petroleum and Energy Studies (UPES), Dehradun  
**Repository:** [Akshzzt/BACKEND](https://github.com/Akshzzt/BACKEND)  
**Live Portal:** [https://akshzzt.github.io/BACKEND/](https://akshzzt.github.io/BACKEND/)  
**Course Manual Reference:** [UPES SoCS Backend Development Lab](https://upessocs.github.io/#d=/Lectures/Backend%20Development/Lab&f=list.txt)

---

## Executive Summary

This report consolidates all laboratory coursework completed for the **Backend Development** course—progressing from foundational HTML5, CSS3, responsive design, CSS frameworks, and modern JavaScript (ES6+, DOM, AJAX/XML/JSON) to server-side Node.js/Express/EJS, MongoDB authentication, PostgreSQL relational querying, Django MTV web applications, and a containerized full-CRUD Content Management System (CMS) for the Mid-Term and Final Lab Examinations.

---

## Master Experiment Index

| # | Experiment / Exam | Directory | Tech Stack | Status |
|---|---|---|---|---|
| **Exp 01** | HTML5 Elements Showcase | [`Experiment-01/`](Experiment-01/) | HTML5, CSS3, Canvas, SVG | Completed |
| **Exp 02** | CSS Types and Selectors | [`Experiment-02/`](Experiment-02/) | Inline, Internal, External, `@import`, Print CSS | Completed |
| **Exp 03** | Responsive Web Design | [`Experiment-03-Responsive/`](Experiment-03-Responsive/) | HTML5, Flexbox, CSS Grid, Media Queries | Completed |
| **Exp 04** | Bootstrap vs Tailwind CSS | [`Experiment-04/`](Experiment-04/) | Bootstrap 5.3.3, Tailwind CSS | Completed |
| **Exp 05** | JavaScript Fundamentals & Library | [`Experiment-05/`](Experiment-05/) | Vanilla JS (Arrays, Objects, Functions) | Completed |
| **Exp 07 & 08** | ES6 Modules & DOM Events | [`Experiment-07-08/`](Experiment-07-08/) | ES6 (`import`/`export`, Classes), DOM Events | Completed |
| **Exp 09–11** | AJAX, XML, JSON & Node HTTP Server | [`Experiment-09-10-11/`](Experiment-09-10-11/) | Fetch API, jQuery `$.ajax`, XML `DOMParser`, Node `http` | Completed |
| **Exp 12** | Node.js, Express and EJS | [`Experiment-12-NodeJS-Express-EJS/`](Experiment-12-NodeJS-Express-EJS/) | Node.js, Express, EJS, Nodemon | Completed |
| **Exp 13A** | MongoDB & Express Authentication | [`Experiment-13A-MongoDB-Auth/`](Experiment-13A-MongoDB-Auth/) | Express, Mongoose, `bcryptjs`, `express-session` | Completed |
| **Exp 14** | PostgreSQL Relational Database | [`Experiment-14-PostgreSQL/`](Experiment-14-PostgreSQL/) | PostgreSQL, SQL DDL/DML, B-Tree Indexes | Completed |
| **Exp 15** | Django To-Do Application | [`Experiment-15/`](Experiment-15/) | Python, Django, SQLite ORM, `TestCase` | Completed |
| **Mid & End Exam** | Blog CMS + Docker Volume Persistence | [`cms-lab/`](cms-lab/) | Node.js, Express, EJS, MongoDB / JSON, Docker | Completed |

---

## Detailed Experiment Reports

### Experiment 01 — HTML5 Elements
- **Objective:** Build an interactive webpage demonstrating semantic HTML5 structure, form validation controls, native media, vector graphics, and Canvas 2D rendering without external frameworks.
- **Files Implemented:** [`Experiment-01/index.html`](Experiment-01/index.html), [`styles.css`](Experiment-01/styles.css), [`script.js`](Experiment-01/script.js), and [`Experiment-01/assets/`](Experiment-01/assets/) (`captions.vtt`, `chime.wav`, `diagram.svg`, `map-graphic.svg`, `poster.svg`, `iframe-sample.html`).
- **Key Features:** Semantic containers (`header`, `nav`, `main`, `article`, `aside`, `footer`), HTML5 input types & validation, native `<audio>`/`<video>` with WebVTT captions, `<canvas>` drawing via `script.js`, `<svg>`, and `<dialog>`/`<details>`.
- **How to Run:** Open [`Experiment-01/index.html`](Experiment-01/index.html) in any modern browser.
- **Output Preview:**
  ![Exp 01 Output](screenshots/exp01_output.jpg)

---

### Experiment 02 — Cascading Style Sheets (CSS)
- **Objective:** Demonstrate all CSS inclusion mechanisms, selector specificity resolution, cascade precedence, and print media styling.
- **Files Implemented:** [`Experiment-02/index.html`](Experiment-02/index.html), [`styles.css`](Experiment-02/styles.css), [`imported.css`](Experiment-02/imported.css), [`print.css`](Experiment-02/print.css).
- **Key Features:** Side-by-side demonstration of inline styles, internal `<style>`, external `styles.css`, `@import` (`imported.css`), and `media="print"` (`print.css`), alongside specificity and Box Model examples.
- **How to Run:** Open [`Experiment-02/index.html`](Experiment-02/index.html) in a browser and check Print Preview (`Ctrl+P`) for `print.css`.
- **Output Preview:**
  ![Exp 02 Output](screenshots/exp02_output.jpg)

---

### Experiment 03 — Responsive Web Design
- **Objective:** Build a responsive webpage using pure HTML5 and CSS3 that adapts cleanly across mobile, tablet, and desktop screen widths.
- **Files Implemented:** [`Experiment-03-Responsive/index.html`](Experiment-03-Responsive/index.html).
- **Key Features:** Mobile-first media queries, responsive navigation bar with mobile toggle, Flexbox feature cards, CSS Grid layouts, fluid typography, and `:root` CSS custom properties.
- **How to Run:** Open [`Experiment-03-Responsive/index.html`](Experiment-03-Responsive/index.html) in a browser and resize the viewport.
- **Output Preview:**
  ![Exp 03 Output](screenshots/exp03_output.png)

---

### Experiment 04 — Responsive Web Pages with Bootstrap & Tailwind CSS
- **Objective:** Build the same responsive layout using both Bootstrap (component-based) and Tailwind CSS (utility-first) and compare class verbosity, structure, and readability.
- **Files Implemented:** [`Experiment-04/index.html`](Experiment-04/index.html), [`exp04-bootstrap.html`](Experiment-04/exp04-bootstrap.html), [`exp04-tailwind.html`](Experiment-04/exp04-tailwind.html), [`assets/hero.svg`](Experiment-04/assets/hero.svg).
- **Key Findings:**
  - `exp04-bootstrap.html` uses **140 total CSS class tokens** (70 unique classes across 73 elements, ~1.9 classes/element) using semantic component classes (`navbar`, `card`, `form-control`).
  - `exp04-tailwind.html` uses **250 total CSS class tokens** (102 unique classes across 52 elements, ~4.8 classes/element) with inline utility styling.
  - `index.html` provides an interactive desktop/mobile (390px) side-by-side preview of both pages.
- **How to Run:** Open [`Experiment-04/index.html`](Experiment-04/index.html) in a browser.
- **Output Preview:**
  ![Exp 04 Output](screenshots/exp04_output.png)

---

### Experiment 05 — JavaScript Arrays, Objects, Functions & Library Utility
- **Objective:** Practice core JavaScript data structures, functions, DOM updates, and build a reusable in-memory Library Book Manager utility.
- **Files Implemented:** [`Experiment-05/index.html`](Experiment-05/index.html), [`library.js`](Experiment-05/library.js), [`script.js`](Experiment-05/script.js), [`script2.js`](Experiment-05/script2.js).
- **Key Features:**
  - `library.js` implements `addBook(title, author)` (with input validation) and case-insensitive `findBook(title)` running in both browser and Node.js.
  - Interactive UI allowing adding/searching books with mirrored console output directly on the page.
- **How to Run:** Open [`Experiment-05/index.html`](Experiment-05/index.html) in a browser (and optionally inspect DevTools Console).
- **Output Preview:**
  ![Exp 05 Output](screenshots/exp05_output.png)

---

### Experiments 07 & 08 — ES6 Modules, DOM Manipulation & Event Handling
- **Objective:** Demonstrate modern ES6+ JavaScript features alongside DOM manipulation, event listeners, event delegation, and propagation control.
- **Files Implemented:** [`Experiment-07-08/index.html`](Experiment-07-08/index.html), [`app.js`](Experiment-07-08/app.js), [`dom-events-demo.html`](Experiment-07-08/dom-events-demo.html), [`dom-events-demo.js`](Experiment-07-08/dom-events-demo.js), [`es6-demo.mjs`](Experiment-07-08/es6-demo.mjs), [`math.mjs`](Experiment-07-08/math.mjs).
- **Key Features:**
  - **ES6 (`es6-demo.mjs` & `math.mjs`):** `let`/`const`, arrow functions, default parameters, template literals, destructuring, spread/rest operators, ES6 `class`/`extends`/`super`, and `import`/`export`.
  - **DOM & Events (`dom-events-demo.html` & `index.html`):** Interactive ES6 To-Do app, dynamic DOM node append/remove, `preventDefault()`, event delegation, bubbling, and `stopPropagation()` playground.
- **How to Run:** Run `node es6-demo.mjs` for the Node ES6 module demo and open `index.html` / `dom-events-demo.html` in a browser.
- **Output Preview:**
  ![Exp 07 & 08 Output](screenshots/exp07_08_output.png)

---

### Experiments 09, 10 & 11 — AJAX, XML, JSON, jQuery & Node.js HTTP Server
- **Objective:** Implement asynchronous client-server data loading using Fetch API, jQuery `$.ajax`, XML `DOMParser`, JSON datasets, and a custom Node.js `http` server.
- **Files Implemented:** [`Experiment-09-10-11/server.js`](Experiment-09-10-11/server.js), [`index.html`](Experiment-09-10-11/index.html), [`style.css`](Experiment-09-10-11/style.css), [`app.js`](Experiment-09-10-11/app.js), [`students.json`](Experiment-09-10-11/students.json), [`courses.json`](Experiment-09-10-11/courses.json), [`students.xml`](Experiment-09-10-11/students.xml).
- **Key Features:**
  - Custom Node `http` server (`127.0.0.1:3000`) with path-traversal protection serving static assets plus `/api/students` and `/api/courses` JSON endpoints.
  - Frontend directory supporting Fetch JSON, XML `DOMParser`, jQuery `$.ajax`, live student search, and course filtering.
- **How to Run:** Run `node server.js` inside `Experiment-09-10-11/` and open `http://localhost:3000`.
- **Output Preview:**
  ![Exp 09–11 Output](screenshots/exp09_10_11_output.png)

---

### Experiment 12 — Node.js, NPM, Express, Nodemon & EJS
- **Objective:** Build a server-side Express.js application supporting multiple response types, route/query parameters, form parsing, EJS templating, and error handling.
- **Files Implemented:** [`Experiment-12-NodeJS-Express-EJS/app.js`](Experiment-12-NodeJS-Express-EJS/app.js), [`package.json`](Experiment-12-NodeJS-Express-EJS/package.json), [`public/style.css`](Experiment-12-NodeJS-Express-EJS/public/style.css), and `views/` (`index.ejs`, `user.ejs`, `form.ejs`, `students.ejs`, `about.ejs`, `404.ejs`).
- **Key Features:**
  - Middleware: `express.urlencoded()`, `express.json()`, `express.static('public')`, and custom timestamped request logger.
  - Routes: `/`, `/text`, `/html`, `/json`, `/status` (HTTP 201), `/user/:id`, `/product/:category/:id`, `/search`, `/calculate`, `GET/POST /form`, `/students`, `/about`, and custom 404/500 handlers.
- **How to Run:** Run `npm install && npm run dev` inside `Experiment-12-NodeJS-Express-EJS/` and open `http://localhost:3000`.
- **Output Preview:**
  ![Exp 12 Output](screenshots/exp12_output.jpg)

---

### Experiment 13A — MongoDB, Mongoose & Express Authentication
- **Objective:** Implement persistent user registration, secure password hashing, session-based login, protected dashboard routing, and user management with MongoDB.
- **Files Implemented:** [`Experiment-13A-MongoDB-Auth/server.js`](Experiment-13A-MongoDB-Auth/server.js), [`package.json`](Experiment-13A-MongoDB-Auth/package.json).
- **Key Features:**
  - Mongoose `User` schema (`username`, `email`, `password`, `createdAt`) connected to `mongodb://localhost:27017/userdb`.
  - Passwords hashed with `bcryptjs` (10 salt rounds) before saving; verified via `userSchema.methods.comparePassword`.
  - Session persistence via `express-session` (30-minute cookie) and `requireAuth` guard protecting `/dashboard`.
  - Password field excluded in `/users` listing via `User.find({}, '-password')`.
- **How to Run:** Start `mongod`, run `npm install && npm run dev` inside `Experiment-13A-MongoDB-Auth/`, and open `http://localhost:4000`.
- **Output Preview:**
  ![Exp 13A Output](screenshots/exp13a_output.jpg)

---

### Experiment 14 — PostgreSQL Relational Database
- **Objective:** Design and query a relational student database in PostgreSQL using constraints, CRUD operations, aggregations, conditional logic, and indexing.
- **Files Implemented:** [`Experiment-14-PostgreSQL/exp14_postgresql.sql`](Experiment-14-PostgreSQL/exp14_postgresql.sql).
- **Key Features:**
  - Table `students` with `GENERATED ALWAYS AS IDENTITY` primary key, `UNIQUE NOT NULL` email, `CHECK (marks BETWEEN 0 AND 100)`, and default values.
  - Queries covering filtering (`WHERE branch = 'CSE'`, `enrollment_date > '2024-01-01'`), subqueries (`marks > AVG(marks)`), `GROUP BY` aggregations (`COUNT`, `AVG`, `MAX`), `UPDATE`, soft & hard `DELETE`, `CASE` grade classification, `ILIKE`, and B-Tree indexes (`idx_students_branch`, `idx_students_email`) verified with `EXPLAIN ANALYZE`.
- **How to Run:** Execute `psql -U postgres -d postgres -f Experiment-14-PostgreSQL/exp14_postgresql.sql`.
- **Output Preview:**
  ![Exp 14 Output](screenshots/exp14_output.jpg)

---

### Experiment 15 — Django To-Do Application (MTV + Unit Tests)
- **Objective:** Build a full-stack To-Do web application in Python/Django using the Model-Template-View (MTV) pattern, SQLite ORM, modular partial templates, static assets, and automated unit tests.
- **Files Implemented:** [`Experiment-15/manage.py`](Experiment-15/manage.py), `todo_project/`, `todo/` (`models.py`, `views.py`, `urls.py`, `admin.py`, `tests.py`, `templates/todo/`), and `static/`.
- **Key Features:**
  - `Task` model (`title`, `completed`, `created_at`) persisted in SQLite.
  - Views (`task_list`, `add_task`, `toggle_task`, `delete_task`) with reusable partials (`_navbar.html`, `_task_item.html`, `_footer.html`) extending `base.html`.
  - 6 automated unit tests in `todo/tests.py` verifying model behavior, templates, static asset discovery, task CRUD, and 404 handling (all 6 tests passing in `0.047s`).
- **How to Run:** Run `python manage.py migrate`, `python manage.py runserver` (`http://127.0.0.1:8000`), and `python manage.py test`.
- **Output Previews:**
  ![Exp 15 Browser Output](screenshots/exp15_output.png)
  ![Exp 15 Terminal & Tests Output](screenshots/exp15_terminal_tests.jpg)

---

## Lab Examinations — Blog CMS & Containerization (`LAB/cms-lab/`)

### Mid-Term Exam (`Exam 01 C`) & Final Exam (`END EXAM.md`)
- **Objective:**
  - **Mid-Term Exam:** Design and implement a server-side rendered Blog CMS using Node.js, Express, EJS, and MongoDB.
  - **Final Exam:** Extend the application to full CRUD (Create, Read, Update, Delete), containerize it with Docker (`Dockerfile`, `.dockerignore`), expose it on a mapped host port (`8080:3000`), and persist data across container restarts/removals via a local volume mount (`docker-data/`).
- **Files Implemented:** [`cms-lab/app.js`](cms-lab/app.js), [`package.json`](cms-lab/package.json), [`Dockerfile`](cms-lab/Dockerfile), [`docker-compose.yml`](cms-lab/docker-compose.yml), [`.dockerignore`](cms-lab/.dockerignore), [`docker-data/.gitkeep`](cms-lab/docker-data/.gitkeep), [`public/style.css`](cms-lab/public/style.css), and `views/` (`posts.ejs`, `post.ejs`, `new-post.ejs`, `edit-post.ejs`).
- **Architecture & Persistence:**
  - Connects to MongoDB (`MONGO_URL`) when available; when MongoDB is absent (e.g., standalone Docker container), `initStore()` automatically falls back to persistent JSON storage at `DATA_DIR/posts.json` (`/app/data/posts.json`).
  - Mounting `-v "${PWD}/docker-data:/app/data"` preserves posts on the host machine even after `docker stop` and `docker rm`.
- **How to Run with Docker:**
  ```powershell
  cd LAB/cms-lab
  docker build -t cms-lab:v1 .
  docker run -d --name cms-lab -p 8080:3000 -v "${PWD}/docker-data:/app/data" cms-lab:v1
  ```
  Open **http://localhost:8080**.
- **Output Previews (App UI, MongoDB & Docker Persistence):**
  ![CMS Home Posts](cms-lab/screenshots/01_cms_home_posts_list.png)
  ![Docker Build](cms-lab/screenshots/05_docker_build.jpg)
  ![Docker Container](cms-lab/screenshots/06_docker_ps_container.jpg)
  ![Docker Browser App](cms-lab/screenshots/07_docker_app_browser.png)
  ![Docker Volume Data JSON](cms-lab/screenshots/08_docker_data_json.png)

---

## Conclusion

All twelve laboratory modules (`Exp 01` through `Exp 15` and the Mid-Term/Final Examination `cms-lab`) have been implemented, executed, and verified with screenshots and documentation—covering frontend structure and styling, client-side JavaScript & asynchronous communication, server-side rendering and RESTful backends, relational and document databases, automated testing, and Docker containerization with persistent volume storage.
