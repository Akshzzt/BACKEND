# Backend Development Laboratory Experiments

**Student:** Akshat Purohit ([@Akshzzt](https://github.com/Akshzzt))  
**SAP / Roll No:** 590014647  
**Institution:** UPES, Dehradun  
**Course Reference:** [UPES SoCS Backend Development Lab Manual](https://upessocs.github.io/#dir=/Lectures/Backend%20Development/Lab/&file=list.txt)

---

## Experiment Index

| # | Experiment | Directory | How to Run | Core Concepts |
|---|---|---|---|---|
| **01** | [HTML5 Elements](Experiment-01/) | `Experiment-01/` | Open `index.html` in browser | Semantic markup, forms, Canvas, SVG, native audio/video |
| **02** | [CSS Types and Selectors](Experiment-02/) | `Experiment-02/` | Open `index.html` in browser | Inline, internal, external, `@import`, and print stylesheets |
| **03** | [Responsive Web Design](Experiment-03-Responsive/) | `Experiment-03-Responsive/` | Open `index.html` in browser | Mobile-first breakpoints, fluid sizing, CSS Grid, nav toggle |
| **04** | [Bootstrap vs Tailwind CSS](Experiment-04/) | `Experiment-04/` | Open `index.html` in browser | Component-based vs utility-first CSS comparison |
| **04B** | [Express Middleware](Exp04-Middleware/) | `Exp04-Middleware/` | `npm install && node app.js` | Request logging, auth guards, body parsing, error handling |
| **05** | [JavaScript Fundamentals & Library](Experiment-05/) | `Experiment-05/` | Open `index.html` in browser | Arrays, objects, functions, reusable JS utility library |
| **05B** | [EJS Templating Engine](Exp05-EJS-Templating/) | `Exp05-EJS-Templating/` | `npm install && npm run dev` | Server-side rendering, loops, conditionals, form processing |
| **07 & 08** | [ES6 Modules & DOM Events](Experiment-07-08/) | `Experiment-07-08/` | Open `index.html` / `node es6-demo.mjs` | ES6 `import`/`export`, classes, DOM event listeners |
| **07 & 08B** | [RESTful API and JWT Authentication](Exp07-REST-API-and-Auth/) | `Exp07-REST-API-and-Auth/` | `npm install && npm run dev` | Books CRUD REST API, bcrypt hashing, JWT Bearer tokens |
| **09–11** | [AJAX, XML, JSON & Node HTTP Server](Experiment-09-10-11/) | `Experiment-09-10-11/` | `node server.js` | Fetch API, jQuery `$.ajax`, XML `DOMParser`, Node HTTP API |
| **09–11B** | [Security, Rate Limiting & Deployment](Exp09-11-Security-RateLimit-Deploy/) | `Exp09-11-Security-RateLimit-Deploy/` | `npm install && npm run dev` | Helmet headers, CORS policies, express-rate-limit, Docker |
| **12** | [Node.js, Express and EJS](Experiment-12-NodeJS-Express-EJS/) | `Experiment-12-NodeJS-Express-EJS/` | `npm install && npm run dev` | Route parameters, query strings, static assets, custom 404 |
| **13A** | [MongoDB Authentication System](Experiment-13A-MongoDB-Auth/) | `Experiment-13A-MongoDB-Auth/` | `npm install && npm run dev` | Mongoose schema models, session storage, protected dashboard |
| **14** | [PostgreSQL Relational Database](Experiment-14-PostgreSQL/) | `Experiment-14-PostgreSQL/` | Execute script in `psql` | DDL constraints, SQL CRUD operations, aggregations, B-Tree indexes |
| **15** | [Django To-Do Application](Experiment-15/) | `Experiment-15/` | `python manage.py runserver` | Django MTV, SQLite ORM, partial templates, unit tests |
| **15B** | [Real-time Chat with Socket.IO](Exp15-Realtime-Chat-SocketIO/) | `Exp15-Realtime-Chat-SocketIO/` | `npm install && npm run dev` | WebSocket bidirectional events, broadcast messaging, presence |
| **CMS** | [CMS Lab (Express, EJS & MongoDB)](cms-lab/) | `cms-lab/` | `npm install && node app.js` | Blog post CRUD views, MongoDB `ObjectId` queries |

---

## Notes on Running Projects
- **Static HTML/CSS/JS experiments** (`Experiment-01` to `Experiment-05`) can be opened directly in a web browser.
- **Node.js / Express projects** require `npm install` inside the respective experiment folder before starting (`node app.js`, `node server.js`, or `npm run dev`).
- **MongoDB experiments** (`Experiment-13A-MongoDB-Auth`, `cms-lab`) expect a local MongoDB server running on `127.0.0.1:27017`.
- **Django project** (`Experiment-15`) runs via `python manage.py runserver` and includes automated tests via `python manage.py test`.
