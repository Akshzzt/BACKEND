# Backend Development – UPES 2026

**Author:** Akshat Purohit ([@Akshzzt](https://github.com/Akshzzt))  
**SAP / Roll No:** 590014647  
**Course:** B.Tech CSE (5th Semester) | Backend Development | UPES, Dehradun  
**Live Portal:** [https://akshzzt.github.io/BACKEND/](https://akshzzt.github.io/BACKEND/)

---

## Repository Structure

This repository holds my laboratory experiments, theory unit implementations, assignments, and projects for the Backend Development course. Every directory and documentation link is structured for direct browsing and GitHub Pages hosting.

### 1. [Laboratory Experiments (`LAB/`)](LAB/)

Practical implementations covering HTML5, CSS3, responsive design, JavaScript & ES6, Express.js middleware, EJS templating, REST APIs, JWT authentication, security hardening, MongoDB, PostgreSQL, Django, and real-time WebSockets.

| Experiment | Title | Webpage / Docs | Core Focus |
|---|---|---|---|
| **Exp 01** | HTML5 Elements | [Open Webpage](LAB/Experiment-01/) | Semantic structure, forms, Canvas, SVG, native media |
| **Exp 02** | CSS Types and Selectors | [Open Webpage](LAB/Experiment-02/) | Inline, internal, external, `@import`, and print stylesheets |
| **Exp 03** | Responsive Web Design | [Open Webpage](LAB/Experiment-03-Responsive/) | Media queries, fluid sizing, CSS Grid, mobile-first layout |
| **Exp 04** | Bootstrap vs Tailwind CSS | [Open Webpage](LAB/Experiment-04/) | Component-based vs utility-first CSS comparison |
| **Exp 04B** | Express Middleware | [View Docs](LAB/Exp04-Middleware/) | Request logger, token auth guard, error handling pipeline |
| **Exp 05** | JavaScript Fundamentals | [Open Webpage](LAB/Experiment-05/) | Arrays, objects, functions, reusable JS utility library |
| **Exp 05B** | EJS Templating Engine | [View Docs](LAB/Exp05-EJS-Templating/) | Server-side rendering, view layouts, dynamic routing |
| **Exp 07 & 08** | ES6 Modules & DOM Events | [Open Webpage](LAB/Experiment-07-08/) | ES6 `import`/`export`, classes, DOM event listeners |
| **Exp 07 & 08B** | RESTful API and JWT Auth | [View Docs](LAB/Exp07-REST-API-and-Auth/) | Books CRUD API, bcrypt hashing, JSON Web Tokens |
| **Exp 09–11** | AJAX, XML, JSON & Node HTTP | [View Docs](LAB/Experiment-09-10-11/) | Fetch API, jQuery `$.ajax`, XML `DOMParser`, Node HTTP API |
| **Exp 09–11B** | Security, Rate Limiting & Docker | [View Docs](LAB/Exp09-11-Security-RateLimit-Deploy/) | Helmet headers, CORS policies, rate limiting, Docker |
| **Exp 12** | Node.js, Express and EJS | [View Docs](LAB/Experiment-12-NodeJS-Express-EJS/) | Route parameters, query strings, POST body parsing |
| **Exp 13A** | MongoDB Authentication | [View Docs](LAB/Experiment-13A-MongoDB-Auth/) | Mongoose models, session-based auth, password hashing |
| **Exp 14** | PostgreSQL Relational Database | [View Docs](LAB/Experiment-14-PostgreSQL/) | Schema constraints, SQL CRUD, aggregations, indexing |
| **Exp 15** | Django To-Do Application | [View Docs](LAB/Experiment-15/) | Django MTV, SQLite ORM, partial templates, unit tests |
| **Exp 15B** | Real-time Chat with Socket.IO | [View Docs](LAB/Exp15-Realtime-Chat-SocketIO/) | WebSockets, event broadcasting, live client management |

Open the full [Laboratory Experiments Index](LAB/) for setup steps, descriptions, and output previews.

---

### 2. [Theory Unit Codes and Assignments (`Theory/`)](Theory/)

Includes seven unit-wise backend implementations spanning Units 1 through 5 along with both course assignments:

- **Unit 1:** [HTTP, Cookies, Sessions and REST API](Theory/Unit1-Sessions-Cookies-API/demo.html) ([Docs](Theory/Unit1-Sessions-Cookies-API/))
- **Unit 2:** [SQL Schema, 3NF Normalization and Indexing](Theory/Unit2-SQL-Schema-Optimization/demo.html) ([Docs](Theory/Unit2-SQL-Schema-Optimization/))
- **Unit 2:** [REST API Versioning and RBAC](Theory/Unit2-REST-Versioning-RBAC/demo.html) ([Docs](Theory/Unit2-REST-Versioning-RBAC/))
- **Unit 3:** [Third-Party API Integration and TTL Caching](Theory/Unit3-Caching-ThirdParty-API/demo.html) ([Docs](Theory/Unit3-Caching-ThirdParty-API/))
- **Unit 4:** [Docker, CI/CD Pipeline and Health Monitoring](Theory/Unit4-Docker-CICD-Monitoring/demo.html) ([Docs](Theory/Unit4-Docker-CICD-Monitoring/))
- **Unit 5:** [Microservices Service Discovery and Async Events](Theory/Unit5-Microservices-Discovery/demo.html) ([Docs](Theory/Unit5-Microservices-Discovery/))
- **Unit 5:** [Serverless FaaS and Performance Profiling](Theory/Unit5-Serverless-Profiling/demo.html) ([Docs](Theory/Unit5-Serverless-Profiling/))
- **Assignment 1:** [Notes Application Report](Theory/Assignment_1_MyNotesApp/README.md) and [Live Notes App](Theory/Assignment_1_MyNotesApp/index.html)
- **Assignment 2:** [PostgreSQL JSONB Report](Theory/assignment-2-jsonb/Assignment_2_Akshat_Purohit.md), [SQL & MongoDB Script Viewer](Theory/assignment-2-jsonb/viewer.html), [PostgreSQL Queries](Theory/assignment-2-jsonb/postgres_queries.sql), and [MongoDB Queries](Theory/assignment-2-jsonb/mongo_queries.js)

Open the [Theory Coursework Index](Theory/) for full details across all units.

---

### 3. [Content Management System (`LAB/cms-lab/`)](LAB/cms-lab/)

A containerized full-CRUD blog management application built using Node.js, Express, EJS templates, and MongoDB (with automatic JSON volume persistence fallback when running standalone in Docker).

- `GET /` or `GET /posts`: Lists stored blog posts sorted newest-first.
- `GET /posts/new` and `POST /posts`: Create post interface with validation and persistence.
- `GET /posts/:id`: Detailed view querying a single post.
- `GET /posts/:id/edit` and `POST /posts/:id/edit`: Edit and update existing posts.
- `POST /posts/:id/delete`: Delete a post.

Open the [CMS Project Docs](LAB/cms-lab/) for route tables, Docker instructions, output previews, and setup steps.

---

### 4. PBL TASK — DockerAPI (Containerized FastAPI Service)

A containerized Student Management API built with FastAPI, tested automatically with `pytest` and `requests`, and deployed through a GitHub Actions CI/CD pipeline to Docker Hub.

- **Repository:** [Akshzzt/DockerAPI](https://github.com/Akshzzt/DockerAPI)
- **Docker Hub Image:** [akshzzt/student-api](https://hub.docker.com/r/akshzzt/student-api)
- **Live Hosted URL:** [Student Management API](https://akshzzt-student-api.onrender.com/)

#### What Was Implemented

- **FastAPI Application (`main.py`):** Stateless Student Management API with `/`, `/health`, and full CRUD routes under `/students`, plus structured request logging middleware.
- **Automated Route Testing (`automationTesting.py`):** Verifies all endpoints and error responses using `requests` and `pytest`.
- **Containerization (`Dockerfile` & `docker-compose.yml`):** Packages the service on `python:3.12-slim` with a `/health` check and single-command local orchestration.
- **CI/CD Pipeline (`.github/workflows/ActionsYaml.yaml`):** Runs `automationTesting.py` on every push and pull request to `main`, then builds and pushes the Docker image to Docker Hub once tests pass.

---

## Technologies Used

- **Frontend:** HTML5, CSS3, Bootstrap, Tailwind CSS, JavaScript (ES6+), jQuery
- **Backend:** Node.js, Express.js, Python, Django, FastAPI, Socket.IO
- **Templating:** EJS, Django Templates
- **Databases:** MongoDB, PostgreSQL, SQLite
- **DevOps & Security:** Docker, Docker Compose, GitHub Actions, Helmet, CORS, Rate Limiting, JWT, bcrypt
