# Backend Development Laboratory Experiments

**Student:** Akshat Purohit ([@Akshzzt](https://github.com/Akshzzt))  
**SAP / Roll No:** 590014647  
**Institution:** UPES, Dehradun  
**Course Reference:** [UPES SoCS Backend Development Lab Manual](https://upessocs.github.io/#dir=/Lectures/Backend%20Development/Lab/&file=list.txt)

---

## Experiment Index

| # | Experiment | Directory | How to Run | Core Concepts |
|---|---|---|---|---|
| **01** | [HTML5 Elements](#exp-01--html5-elements) | `Experiment-01/` | Open `index.html` in browser | Semantic markup, forms, Canvas, SVG, native audio/video |
| **02** | [CSS Types and Selectors](#exp-02--css-types-and-selectors) | `Experiment-02/` | Open `index.html` in browser | Inline, internal, external, `@import`, and print stylesheets |
| **03** | [Responsive Web Design](#exp-03--responsive-web-design) | `Experiment-03-Responsive/` | Open `index.html` in browser | Mobile-first breakpoints, fluid sizing, CSS Grid, nav toggle |
| **04** | [Bootstrap vs Tailwind CSS](#exp-04--bootstrap-vs-tailwind-css) | `Experiment-04/` | Open `index.html` in browser | Component-based vs utility-first CSS comparison |
| **04B** | [Express Middleware](#exp-04b--express-middleware) | `Exp04-Middleware/` | `npm install && node app.js` | Request logging, auth guards, body parsing, error handling |
| **05** | [JavaScript Fundamentals & Library](#exp-05--javascript-fundamentals--library) | `Experiment-05/` | Open `index.html` in browser | Arrays, objects, functions, reusable JS utility library |
| **05B** | [EJS Templating Engine](#exp-05b--ejs-templating-engine) | `Exp05-EJS-Templating/` | `npm install && npm run dev` | Server-side rendering, loops, conditionals, form processing |
| **07 & 08** | [ES6 Modules & DOM Events](#exp-07--08--es6-modules--dom-events) | `Experiment-07-08/` | Open `index.html` / `node es6-demo.mjs` | ES6 `import`/`export`, classes, DOM event listeners |
| **07 & 08B** | [RESTful API and JWT Authentication](#exp-07--08b--restful-api-and-jwt-authentication) | `Exp07-REST-API-and-Auth/` | `npm install && npm run dev` | Books CRUD REST API, bcrypt hashing, JWT Bearer tokens |
| **09–11** | [AJAX, XML, JSON & Node HTTP Server](#exp-0911--ajax-xml-json--node-http-server) | `Experiment-09-10-11/` | `node server.js` | Fetch API, jQuery `$.ajax`, XML `DOMParser`, Node HTTP API |
| **09–11B** | [Security, Rate Limiting & Deployment](#exp-0911b--security-rate-limiting--deployment) | `Exp09-11-Security-RateLimit-Deploy/` | `npm install && npm run dev` | Helmet headers, CORS policies, express-rate-limit, Docker |
| **12** | [Node.js, Express and EJS](#exp-12--nodejs-express-and-ejs) | `Experiment-12-NodeJS-Express-EJS/` | `npm install && npm run dev` | Route parameters, query strings, static assets, custom 404 |
| **13A** | [MongoDB Authentication System](#exp-13a--mongodb-authentication-system) | `Experiment-13A-MongoDB-Auth/` | `npm install && npm run dev` | Mongoose schema models, session storage, protected dashboard |
| **14** | [PostgreSQL Relational Database](#exp-14--postgresql-relational-database) | `Experiment-14-PostgreSQL/` | Execute script in `psql` | DDL constraints, SQL CRUD operations, aggregations, B-Tree indexes |
| **15** | [Django To-Do Application](#exp-15--django-to-do-application) | `Experiment-15/` | `python manage.py runserver` | Django MTV, SQLite ORM, partial templates, unit tests |
| **15B** | [Real-time Chat with Socket.IO](#exp-15b--real-time-chat-with-socketio) | `Exp15-Realtime-Chat-SocketIO/` | `npm install && npm run dev` | WebSocket bidirectional events, broadcast messaging, presence |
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

---

## Exp 04 – Bootstrap vs Tailwind CSS

**Overview:** Side-by-side comparison of component-based CSS (Bootstrap) and utility-first CSS (Tailwind CSS) across responsive grids, cards, forms, and navigation components.

### Files
- [`Experiment-04/index.html`](Experiment-04/index.html), [`exp04-bootstrap.html`](Experiment-04/exp04-bootstrap.html), [`exp04-tailwind.html`](Experiment-04/exp04-tailwind.html)

---

## Exp 04B – Express Middleware

**Overview:** Implements the complete Express.js request-response pipeline: custom request logging, payload parsing, route-level `x-auth-token` guards, and centralized 4-parameter error handling.

### Files
- [`Exp04-Middleware/app.js`](Exp04-Middleware/app.js) | [`Exp04-Middleware/package.json`](Exp04-Middleware/package.json) | [`Exp04-Middleware/README.md`](Exp04-Middleware/)

### How to Run
```bash
cd Exp04-Middleware
npm install
node app.js
```
The server starts on **http://localhost:3004**.

### Output Preview
![Exp04B Output 1](Exp04-Middleware/screenshots/1.png)
![Exp04B Output 2](Exp04-Middleware/screenshots/2.png)
![Exp04B Output 3](Exp04-Middleware/screenshots/3.png)

---

## Exp 05 – JavaScript Fundamentals & Library

**Overview:** Explores JavaScript arrays, objects, functions, DOM interaction, and modular script organization with a reusable JavaScript utility library.

### Files
- [`Experiment-05/index.html`](Experiment-05/index.html), [`library.js`](Experiment-05/library.js), [`script.js`](Experiment-05/script.js), [`script2.js`](Experiment-05/script2.js)

---

## Exp 05B – EJS Templating Engine

**Overview:** Demonstrates dynamic server-side rendering (SSR) using EJS templates, including escaped output (`<%= %>`), loops, conditionals, form submissions, and custom 404 pages.

### Files
- [`Exp05-EJS-Templating/app.js`](Exp05-EJS-Templating/app.js) | [`Exp05-EJS-Templating/views/`](Exp05-EJS-Templating/views/) | [`Exp05-EJS-Templating/README.md`](Exp05-EJS-Templating/)

### How to Run
```bash
cd Exp05-EJS-Templating
npm install
npm run dev
```
Open **http://localhost:3005**.

### Output Preview
![Exp05B Output 1](Exp05-EJS-Templating/screenshots/1.png)
![Exp05B Output 2](Exp05-EJS-Templating/screenshots/2.png)
![Exp05B Output 3](Exp05-EJS-Templating/screenshots/3.png)

---

## Exp 07 & 08 – ES6 Modules & DOM Events

**Overview:** Demonstrates ES6 `import`/`export` modules, classes, arrow functions, array methods, and DOM event propagation through an interactive ES6 To-Do app and DOM events playground.

### Files
- [`Experiment-07-08/index.html`](Experiment-07-08/index.html), [`app.js`](Experiment-07-08/app.js), [`dom-events-demo.html`](Experiment-07-08/dom-events-demo.html), [`es6-demo.mjs`](Experiment-07-08/es6-demo.mjs), [`math.mjs`](Experiment-07-08/math.mjs)

---

## Exp 07 & 08B – RESTful API and JWT Authentication

**Overview:** Combines a full REST API for managing a books catalog with bcrypt password hashing and JSON Web Token (JWT) Bearer authentication protecting write/delete routes.

### Files
- [`Exp07-REST-API-and-Auth/server.js`](Exp07-REST-API-and-Auth/server.js) | [`Exp07-REST-API-and-Auth/.env.example`](Exp07-REST-API-and-Auth/.env.example) | [`Exp07-REST-API-and-Auth/README.md`](Exp07-REST-API-and-Auth/)

### How to Run
```bash
cd Exp07-REST-API-and-Auth
cp .env.example .env
npm install
npm run dev
```
The service listens on **http://localhost:3007**.

### Output Preview
![Exp07-08B Output 1](Exp07-REST-API-and-Auth/screenshots/1.png)
![Exp07-08B Output 4](Exp07-REST-API-and-Auth/screenshots/4.png)

*(See [`Exp07-REST-API-and-Auth/README.md`](Exp07-REST-API-and-Auth/) for all 6 screenshots and route tables.)*

---

## Exp 09–11 – AJAX, XML, JSON & Node HTTP Server

**Overview:** Demonstrates asynchronous client-server communication using Fetch API, jQuery `$.ajax`, `DOMParser` for XML, JSON datasets, and a custom Node.js `http` server serving static assets and `/api/students` & `/api/courses`.

### Files
- [`Experiment-09-10-11/server.js`](Experiment-09-10-11/server.js), [`index.html`](Experiment-09-10-11/index.html), [`students.json`](Experiment-09-10-11/students.json), [`courses.json`](Experiment-09-10-11/courses.json), [`students.xml`](Experiment-09-10-11/students.xml)

---

## Exp 09–11B – Security, Rate Limiting & Deployment

**Overview:** Implements production Node.js backend patterns including `dotenv` configuration, Helmet security headers, CORS allowlists, multi-tier `express-rate-limit` throttling, `/health` checks, and Docker / Docker Compose orchestration.

### Files
- [`Exp09-11-Security-RateLimit-Deploy/server.js`](Exp09-11-Security-RateLimit-Deploy/server.js) | [`Dockerfile`](Exp09-11-Security-RateLimit-Deploy/Dockerfile) | [`docker-compose.yml`](Exp09-11-Security-RateLimit-Deploy/docker-compose.yml) | [`Exp09-11-Security-RateLimit-Deploy/README.md`](Exp09-11-Security-RateLimit-Deploy/)

### How to Run
```bash
cd Exp09-11-Security-RateLimit-Deploy
cp .env.example .env
npm install
npm run dev
# Or with Docker:
docker compose up --build
```
The server runs on **http://localhost:3009**.

### Output Preview
![Exp09-11B Docker Output](Exp09-11-Security-RateLimit-Deploy/screenshots/1.png)

*(See [`Exp09-11-Security-RateLimit-Deploy/README.md`](Exp09-11-Security-RateLimit-Deploy/) for all 9 screenshots across Docker, Exp 09, Exp 10, and Exp 11.)*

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

---

## Exp 15B – Real-time Chat with Socket.IO

**Overview:** Full-duplex real-time WebSocket chat server built with Express and Socket.IO, supporting public broadcasting, user join/leave notifications, and live participant tracking.

### Files
- [`Exp15-Realtime-Chat-SocketIO/server.js`](Exp15-Realtime-Chat-SocketIO/server.js) | [`public/index.html`](Exp15-Realtime-Chat-SocketIO/public/index.html) | [`Exp15-Realtime-Chat-SocketIO/README.md`](Exp15-Realtime-Chat-SocketIO/)

### How to Run
```bash
cd Exp15-Realtime-Chat-SocketIO
npm install
npm run dev
```
Open **http://localhost:3015** in two browser tabs to test live messaging.

### Output Preview
![Exp15B Output 1](Exp15-Realtime-Chat-SocketIO/screenshots/1.png)
![Exp15B Output 2](Exp15-Realtime-Chat-SocketIO/screenshots/2.png)
![Exp15B Output 3](Exp15-Realtime-Chat-SocketIO/screenshots/3.png)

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
