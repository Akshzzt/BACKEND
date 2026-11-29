# CMS Lab – Content Management System (Node.js, Express, EJS & MongoDB / Docker)

## Summary
A server-side rendered blog and content management system built with Node.js, Express, EJS templates, and MongoDB (with automatic JSON file persistence fallback when MongoDB is unavailable, such as inside a standalone Docker container). Supports full CRUD operations: listing posts sorted newest-first, creating, viewing, editing, and deleting posts.

## Directory Structure
```text
cms-lab/
├── app.js
├── package.json
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── docker-data/
│   └── .gitkeep
├── public/
│   └── style.css
├── views/
│   ├── posts.ejs
│   ├── post.ejs
│   ├── new-post.ejs
│   └── edit-post.ejs
└── screenshots/
```

## Routes
| Method | Route | Description |
|---|---|---|
| GET | `/` or `/posts` | Lists all stored posts sorted newest-first |
| GET | `/posts/new` | Renders the create-post form |
| POST | `/posts` | Validates and saves a new post |
| GET | `/posts/:id` | Renders a single post |
| GET | `/posts/:id/edit` | Renders the edit-post form |
| POST | `/posts/:id/edit` | Updates an existing post |
| POST | `/posts/:id/delete` | Deletes a post |

## How to Run Locally
If MongoDB is running on `mongodb://127.0.0.1:27017`, the app connects to `cms_lab.posts`. Otherwise it automatically persists posts to `./data/posts.json`.

```bash
cd LAB/cms-lab
npm install
npm start
```
Open **http://localhost:3000** in your browser.

## How to Run with Docker

### Option 1: Docker Compose (App + MongoDB)
```bash
cd LAB/cms-lab
docker compose up --build
```

### Option 2: Standalone Container with Persistent Volume
```bash
cd LAB/cms-lab
docker build -t cms-lab:v1 .
docker run -d --name cms-lab -p 8080:3000 -v "${PWD}/docker-data:/app/data" cms-lab:v1
```
Open **http://localhost:8080** in your browser. Posts are persisted in `docker-data/posts.json` on the host machine.

## Application Previews

### Posts Overview
![All Posts List](screenshots/01_cms_home_posts_list.png)

### Create Post Form
![Create New Post Form](screenshots/02_cms_create_new_post.png)

### Individual Post View
![Post Details](screenshots/03_cms_post_detail_vscode.png)

### Database View
![MongoDB Compass Collection](screenshots/04_cms_mongodb_compass.png)

## Docker & Volume Persistence Previews

### Docker Image Build (`docker build` & `docker images`)
![Docker Build Output](screenshots/05_docker_build.jpg)

### Running Container (`docker ps`)
![Docker Container Running](screenshots/06_docker_ps_container.jpg)

### Containerized App in Browser (`http://localhost:8080`)
![Docker CMS Browser View](screenshots/07_docker_app_browser.png)

### Persistent Data in `docker-data/posts.json`
![Docker Volume Persistence JSON](screenshots/08_docker_data_json.png)
