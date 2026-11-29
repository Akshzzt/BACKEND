# CMS Lab – Content Management System (Node.js, Express, EJS & MongoDB)

## Summary
A server-side rendered blog and content management system built with Node.js, Express, EJS templates, and the native MongoDB driver. Supports listing posts sorted by creation time, creating new posts with validation, and viewing individual posts by MongoDB `ObjectId`.

## Routes
| Method | Route | Description |
|---|---|---|
| GET | `/` | Lists all stored posts sorted newest-first |
| GET | `/posts/new` | Renders the create-post form |
| POST | `/posts` | Validates and inserts a new post into MongoDB (`cms_lab.posts`) |
| GET | `/posts/:id` | Renders a single post looked up by `ObjectId` |

## Files
- [`app.js`](app.js): Express server and MongoDB connection logic
- [`package.json`](package.json): Dependencies (`express`, `ejs`, `mongodb`)
- `views/`: EJS templates (`posts.ejs`, `new-post.ejs`, `post.ejs`)
- `public/style.css`: Stylesheet

## How to Run
Ensure MongoDB is running on `mongodb://127.0.0.1:27017`, then:
```bash
npm install
node app.js
```
Open **http://localhost:3000** in your browser.
