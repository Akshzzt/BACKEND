# Backend Development Laboratory Experiments

**Student:** Akshat Purohit ([@Akshzzt](https://github.com/Akshzzt))  
**SAP / Roll No:** 590014647  
**Institution:** UPES, Dehradun  
**Course Reference:** [UPES SoCS Backend Development Lab Manual](https://upessocs.github.io/#dir=/Lectures/Backend%20Development/Lab/&file=list.txt)  
**Final Report:** [Backend Development — Final Laboratory Report](LAB_FINAL_REPORT.md)

---

## Experiment Index

| # | Experiment | Directory | How to Run | Core Concepts |
|---|---|---|---|---|
| **01** | [HTML5 Elements](#exp-01--html5-elements) | `Experiment-01/` | Open `index.html` in browser | Semantic markup, forms, Canvas, SVG, native audio/video |
| **02** | [CSS Types and Selectors](#exp-02--css-types-and-selectors) | `Experiment-02/` | Open `index.html` in browser | Inline, internal, external, `@import`, and print stylesheets |
| **03** | [Responsive Web Design](#exp-03--responsive-web-design) | `Experiment-03-Responsive/` | Open `index.html` in browser | Mobile-first breakpoints, fluid sizing, CSS Grid, nav toggle |
| **04** | [Bootstrap vs Tailwind CSS](#exp-04--bootstrap-vs-tailwind-css) | `Experiment-04/` | Open `index.html` in browser | Component-based vs utility-first CSS comparison |
| **05** | [JavaScript Fundamentals & Library](#exp-05--javascript-fundamentals--library) | `Experiment-05/` | Open `index.html` in browser | Arrays, objects, functions, reusable JS utility library |
| **07 & 08** | [ES6 Modules & DOM Events](#exp-07--08--es6-modules--dom-events) | `Experiment-07-08/` | Open `index.html` / `node es6-demo.mjs` | ES6 `import`/`export`, classes, DOM event listeners |
| **09–11** | [AJAX, XML, JSON & Node HTTP Server](#exp-0911--ajax-xml-json--node-http-server) | `Experiment-09-10-11/` | `node server.js` | Fetch API, jQuery `$.ajax`, XML `DOMParser`, Node HTTP API |
| **12** | [Node.js, Express and EJS](#exp-12--nodejs-express-and-ejs) | `Experiment-12-NodeJS-Express-EJS/` | `npm install && npm run dev` | Route parameters, query strings, static assets, custom 404 |
| **13A** | [MongoDB Authentication System](#exp-13a--mongodb-authentication-system) | `Experiment-13A-MongoDB-Auth/` | `npm install && npm run dev` | Mongoose schema models, session storage, protected dashboard |
| **14** | [PostgreSQL Relational Database](#exp-14--postgresql-relational-database) | `Experiment-14-PostgreSQL/` | Execute script in `psql` | DDL constraints, SQL CRUD operations, aggregations, B-Tree indexes |
| **15** | [Django To-Do Application](#exp-15--django-to-do-application) | `Experiment-15/` | `python manage.py runserver` | Django MTV, SQLite ORM, partial templates, unit tests |
| **CMS** | [CMS Lab (Express, EJS, MongoDB & Docker)](#cms--content-management-system) | `cms-lab/` | `npm install && npm start` | Full blog CRUD (create, read, edit, delete), Docker persistence |

---

## Exp 01 – HTML5 Elements

**Overview:** A comprehensive demonstration of core HTML5 elements without third-party frameworks, showcasing semantic layout containers, form validation controls, native audio/video, Canvas 2D drawing, and SVG graphics.

### Files
- [`Experiment-01/index.html`](Experiment-01/index.html), [`styles.css`](Experiment-01/styles.css), [`script.js`](Experiment-01/script.js), and [`assets/`](Experiment-01/assets/)

### Output Preview
![Exp01 Output](screenshots/exp01_output.jpg)

---

## Exp 02 – CSS Types and Selectors

**Overview:** Demonstrates all CSS inclusion methods (inline, internal, external, `@import`, and print stylesheets), selector specificity, Box Model mechanics, Flexbox, and CSS Grid.

### Files
- [`Experiment-02/index.html`](Experiment-02/index.html), [`styles.css`](Experiment-02/styles.css), [`imported.css`](Experiment-02/imported.css), [`print.css`](Experiment-02/print.css)

### Output Preview
![Exp02 Output](screenshots/exp02_output.jpg)

---

## Exp 03 – Responsive Web Design

**Overview:** A standalone responsive landing page built with pure HTML5 and CSS3 using mobile-first breakpoints, fluid sizing, CSS Grid (`auto-fit`), and a responsive navigation menu.

### Files
- [`Experiment-03-Responsive/index.html`](Experiment-03-Responsive/index.html)

### Output Preview
![Exp03 Output](screenshots/exp03_output.png)

---

## Exp 04 – Bootstrap vs Tailwind CSS

**Overview:** Side-by-side comparison of component-based CSS (Bootstrap) and utility-first CSS (Tailwind CSS) across responsive grids, cards, forms, and navigation components.

### Files
- [`Experiment-04/index.html`](Experiment-04/index.html), [`exp04-bootstrap.html`](Experiment-04/exp04-bootstrap.html), [`exp04-tailwind.html`](Experiment-04/exp04-tailwind.html)

### Output Preview
![Exp04 Output](screenshots/exp04_output.png)

---

## Exp 05 – JavaScript Fundamentals & Library

**Overview:** Explores JavaScript arrays, objects, functions, DOM interaction, and modular script organization with a reusable JavaScript utility library.

### Files
- [`Experiment-05/index.html`](Experiment-05/index.html), [`library.js`](Experiment-05/library.js), [`script.js`](Experiment-05/script.js), [`script2.js`](Experiment-05/script2.js)

### Output Preview
![Exp05 Output](screenshots/exp05_output.png)

---

## Exp 07 & 08 – ES6 Modules & DOM Events

**Overview:** Demonstrates ES6 `import`/`export` modules, classes, arrow functions, array methods, and DOM event propagation through an interactive ES6 To-Do app and DOM events playground.

### Files
- [`Experiment-07-08/index.html`](Experiment-07-08/index.html), [`app.js`](Experiment-07-08/app.js), [`dom-events-demo.html`](Experiment-07-08/dom-events-demo.html), [`es6-demo.mjs`](Experiment-07-08/es6-demo.mjs), [`math.mjs`](Experiment-07-08/math.mjs)

### Output Preview
![Exp07-08 Output](screenshots/exp07_08_output.png)

---

## Exp 09–11 – AJAX, XML, JSON & Node HTTP Server

**Overview:** Demonstrates asynchronous client-server communication using Fetch API, jQuery `$.ajax`, `DOMParser` for XML, JSON datasets, and a custom Node.js `http` server serving static assets and `/api/students` & `/api/courses`.

### Files
- [`Experiment-09-10-11/server.js`](Experiment-09-10-11/server.js), [`index.html`](Experiment-09-10-11/index.html), [`students.json`](Experiment-09-10-11/students.json), [`courses.json`](Experiment-09-10-11/courses.json), [`students.xml`](Experiment-09-10-11/students.xml)

### Output Preview
![Exp09-11 Output](screenshots/exp09_10_11_output.png)

---

## Exp 12 – Node.js, Express and EJS

**Overview:** Foundation Express backend demonstrating route parameters, query strings, form payload parsing, static asset serving, custom 404 handling, and EJS template rendering.

### Files
- [`Experiment-12-NodeJS-Express-EJS/app.js`](Experiment-12-NodeJS-Express-EJS/app.js) | [`views/`](Experiment-12-NodeJS-Express-EJS/views/) | [`Experiment-12-NodeJS-Express-EJS/README.md`](Experiment-12-NodeJS-Express-EJS/)

### How to Run
```bash
cd Experiment-12-NodeJS-Express-EJS
npm install
npm run dev
```
Open **http://localhost:3000**.

### Output Preview
![Exp12 Output](screenshots/exp12_output.jpg)

---

## Exp 13A – MongoDB Authentication System

**Overview:** Persistent user authentication service built on Express, Mongoose, and MongoDB featuring bcrypt password hashing, session management, protected dashboard access, and password field exclusions.

### Files
- [`Experiment-13A-MongoDB-Auth/server.js`](Experiment-13A-MongoDB-Auth/server.js) | [`Experiment-13A-MongoDB-Auth/package.json`](Experiment-13A-MongoDB-Auth/package.json)

### How to Run
Ensure MongoDB (`mongod`) is running on `127.0.0.1:27017`:
```bash
cd Experiment-13A-MongoDB-Auth
npm install
npm run dev
```
The service listens on **http://localhost:4000**.

### Output Preview
![Exp13A Output](screenshots/exp13a_output.jpg)

---

## Exp 14 – PostgreSQL Relational Database

**Overview:** Relational database management using PostgreSQL covering DDL constraints, SQL CRUD operations, grouped aggregations, conditional `CASE` evaluation, and B-Tree indexing.

### Files
- [`Experiment-14-PostgreSQL/exp14_postgresql.sql`](Experiment-14-PostgreSQL/exp14_postgresql.sql)

### How to Run
```bash
psql -U postgres -d postgres -f Experiment-14-PostgreSQL/exp14_postgresql.sql
```

### Output Preview
![Exp14 Output](screenshots/exp14_output.jpg)

---

## Exp 15 – Django To-Do Application

**Overview:** Full-stack Django To-Do web application implementing MTV (Model-Template-View) architecture, SQLite ORM persistence, reusable partial templates, task toggling/deletion, and automated Django unit tests.

### Files
- [`Experiment-15/manage.py`](Experiment-15/manage.py), [`todo/`](Experiment-15/todo/), [`todo_project/`](Experiment-15/todo_project/)

### How to Run
```bash
cd Experiment-15
python manage.py migrate
python manage.py runserver
# Run unit tests:
python manage.py test
```

### Output Preview
![Exp15 Browser Output](screenshots/exp15_output.png)
![Exp15 Terminal & Tests Output](screenshots/exp15_terminal_tests.jpg)

---

## CMS – Content Management System

**Overview:** A full-CRUD blog Content Management System built with Node.js, Express, EJS templates, and MongoDB (with automatic JSON file persistence fallback and Docker containerization). Supports creating, listing, viewing, editing, and deleting posts.

### Files
- [`cms-lab/app.js`](cms-lab/app.js) | [`Dockerfile`](cms-lab/Dockerfile) | [`docker-compose.yml`](cms-lab/docker-compose.yml) | [`cms-lab/README.md`](cms-lab/)

### Output Preview
![CMS Home Posts](cms-lab/screenshots/01_cms_home_posts_list.png)
![CMS Create Post](cms-lab/screenshots/02_cms_create_new_post.png)
![CMS Post Details](cms-lab/screenshots/03_cms_post_detail_vscode.png)
![CMS MongoDB Compass](cms-lab/screenshots/04_cms_mongodb_compass.png)
