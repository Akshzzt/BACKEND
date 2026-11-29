const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017";
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const POSTS_FILE = path.join(DATA_DIR, "posts.json");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

function readJsonPosts() {
    if (!fs.existsSync(POSTS_FILE)) {
        return [];
    }
    try {
        const parsed = JSON.parse(fs.readFileSync(POSTS_FILE, "utf8"));
        return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
        console.error("Failed to read JSON posts file:", err);
        return [];
    }
}

function writeJsonPosts(posts) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(POSTS_FILE, JSON.stringify(posts, null, 2));
}

function createJsonStore() {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    return {
        async listPosts() {
            return readJsonPosts().sort(
                (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
            );
        },
        async getPostById(id) {
            return readJsonPosts().find((p) => String(p._id) === String(id)) || null;
        },
        async createPost({ title, content, author }) {
            const posts = readJsonPosts();
            posts.push({
                _id: crypto.randomUUID(),
                title,
                content,
                author,
                createdAt: new Date().toISOString()
            });
            writeJsonPosts(posts);
        },
        async updatePost(id, { title, content, author }) {
            const posts = readJsonPosts();
            const post = posts.find((p) => String(p._id) === String(id));
            if (!post) return false;
            post.title = title;
            post.content = content;
            post.author = author;
            post.updatedAt = new Date().toISOString();
            writeJsonPosts(posts);
            return true;
        },
        async deletePost(id) {
            const posts = readJsonPosts();
            const filtered = posts.filter((p) => String(p._id) !== String(id));
            if (filtered.length === posts.length) return false;
            writeJsonPosts(filtered);
            return true;
        }
    };
}

function createMongoStore(collection) {
    function toObjectId(id) {
        return ObjectId.isValid(id) ? new ObjectId(id) : null;
    }

    return {
        async listPosts() {
            return collection.find({}).sort({ createdAt: -1 }).toArray();
        },
        async getPostById(id) {
            const objectId = toObjectId(id);
            if (!objectId) return null;
            return collection.findOne({ _id: objectId });
        },
        async createPost({ title, content, author }) {
            await collection.insertOne({
                title,
                content,
                author,
                createdAt: new Date()
            });
        },
        async updatePost(id, { title, content, author }) {
            const objectId = toObjectId(id);
            if (!objectId) return false;
            const res = await collection.updateOne(
                { _id: objectId },
                { $set: { title, content, author, updatedAt: new Date() } }
            );
            return res.matchedCount > 0;
        },
        async deletePost(id) {
            const objectId = toObjectId(id);
            if (!objectId) return false;
            const res = await collection.deleteOne({ _id: objectId });
            return res.deletedCount > 0;
        }
    };
}

async function initStore() {
    const client = new MongoClient(MONGO_URL, {
        serverSelectionTimeoutMS: 2000
    });
    try {
        await client.connect();
        await client.db("admin").command({ ping: 1 });
        console.log("MongoDB connected successfully");
        return createMongoStore(client.db("cms_lab").collection("posts"));
    } catch (error) {
        console.log("MongoDB not available; using JSON persistence at:", POSTS_FILE);
        try {
            await client.close();
        } catch (_) {
            // ignore close error
        }
        return createJsonStore();
    }
}

function registerRoutes(store) {
    app.get(["/", "/posts"], async (req, res) => {
        const posts = await store.listPosts();
        res.render("posts", { posts });
    });

    app.get("/posts/new", (req, res) => {
        res.render("new-post");
    });

    app.post("/posts", async (req, res) => {
        const title = (req.body.title || "").trim();
        const content = (req.body.content || "").trim();
        const author = (req.body.author || "").trim();

        if (!title || !content || !author) {
            return res.status(400).send("Title, content, and author are required.");
        }

        await store.createPost({ title, content, author });
        res.redirect("/");
    });

    app.get("/posts/:id", async (req, res) => {
        const post = await store.getPostById(req.params.id);
        if (!post) {
            return res.status(404).send("Post not found");
        }
        res.render("post", { post });
    });

    app.get("/posts/:id/edit", async (req, res) => {
        const post = await store.getPostById(req.params.id);
        if (!post) {
            return res.status(404).send("Post not found");
        }
        res.render("edit-post", { post });
    });

    app.post("/posts/:id/edit", async (req, res) => {
        const title = (req.body.title || "").trim();
        const content = (req.body.content || "").trim();
        const author = (req.body.author || "").trim();

        if (!title || !content || !author) {
            return res.status(400).send("Title, content, and author are required.");
        }

        const updated = await store.updatePost(req.params.id, {
            title,
            content,
            author
        });
        if (!updated) {
            return res.status(404).send("Post not found");
        }
        res.redirect(`/posts/${req.params.id}`);
    });

    app.post("/posts/:id/delete", async (req, res) => {
        const deleted = await store.deletePost(req.params.id);
        if (!deleted) {
            return res.status(404).send("Post not found");
        }
        res.redirect("/");
    });
}

async function startServer() {
    const store = await initStore();
    registerRoutes(store);
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

if (require.main === module) {
    startServer();
}

module.exports = { app, initStore, registerRoutes, createJsonStore };
