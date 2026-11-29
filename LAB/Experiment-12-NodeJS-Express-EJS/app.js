// ============================================================
// Experiment 12 â€“ Node.js, NPM, Express, Nodemon and EJS
// Akshat Purohit | Backend Development Lab | UPES 2026
// ============================================================
// How to run:
//   npm install          (installs express, ejs, nodemon)
//   npm run dev          (starts server with nodemon on port 3000)
//   npm start            (starts server with node on port 3000)
// ============================================================

const express = require('express');
const path    = require('path');
const app     = express();
const PORT    = 3000;

// â”€â”€â”€ 1. MIDDLEWARE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Parse URL-encoded form bodies (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));
// Parse JSON bodies
app.use(express.json());
// Serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));

// â”€â”€â”€ 2. TEMPLATE ENGINE (EJS) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// â”€â”€â”€ 3. SIMPLE LOGGER MIDDLEWARE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.use((req, res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.url}`);
  next(); // pass control to the next middleware/route
});

// â”€â”€â”€ 4. ROUTES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

// HOME â€“ demonstrates res.render() with EJS
app.get('/', (req, res) => {
  res.render('index', {
    title:  'Experiment 12 â€“ Node.js & Express',
    author: 'Akshat Purohit',
    year:   new Date().getFullYear(),
    routes: [
      { path: '/',           desc: 'Home â€“ EJS render' },
      { path: '/text',       desc: 'res.send() â€“ plain text' },
      { path: '/html',       desc: 'res.send() â€“ HTML string' },
      { path: '/json',       desc: 'res.json() â€“ JSON response' },
      { path: '/status',     desc: 'res.status(201) â€“ custom status' },
      { path: '/user/42',    desc: 'Route param â€“ :id' },
      { path: '/product/electronics/99', desc: 'Multi-params â€“ :cat/:id' },
      { path: '/search?q=node&page=2',   desc: 'Query params' },
      { path: '/calculate?num1=15&num2=5&operation=add', desc: 'Calc query' },
      { path: '/form',       desc: 'POST form with EJS render' },
      { path: '/students',   desc: 'EJS loop â€“ student table' },
      { path: '/about',      desc: 'Static EJS page' },
    ]
  });
});

// PLAIN TEXT RESPONSE
app.get('/text', (req, res) => {
  res.send('Hello from Express! This is a plain text response.');
});

// HTML STRING RESPONSE
app.get('/html', (req, res) => {
  res.send(`
    <html><head><title>HTML Response</title>
    <link rel="stylesheet" href="/style.css"></head>
    <body>
      <nav class="navbar"><a href="/">â† Home</a></nav>
      <div class="container"><div class="card">
        <h1>HTML Response via res.send()</h1>
        <p>This HTML string was generated directly in the route handler â€” no template engine used.</p>
        <p><strong>Endpoint:</strong> <code>GET /html</code></p>
      </div></div>
    </body></html>
  `);
});

// JSON RESPONSE
app.get('/json', (req, res) => {
  res.json({
    status:  'success',
    message: 'This is a JSON response from Express',
    student: { name: 'Akshat Purohit', course: 'Backend Development', year: 2026 },
    server:  { node: process.version, express: require('./node_modules/express/package.json').version }
  });
});

// CUSTOM HTTP STATUS
app.get('/status', (req, res) => {
  res.status(201).json({
    status:  201,
    message: 'Resource Created Successfully (HTTP 201)',
    hint:    'Use res.status(code).json() to send status with JSON body.'
  });
});

// ROUTE PARAMETER â€“ :id
app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  res.render('user', {
    title: `User #${id}`,
    userId: id,
    user: {
      id,
      name:    `Student ${id}`,
      email:   `student${id}@upes.ac.in`,
      course:  'Backend Development',
      enrolled: new Date().getFullYear()
    }
  });
});

// MULTI ROUTE PARAMETERS â€“ :category/:id
app.get('/product/:category/:id', (req, res) => {
  const { category, id } = req.params;
  res.json({
    product:  { id, category, name: `${category} item #${id}`, price: (parseInt(id) * 9.99).toFixed(2) },
    note:     'Multi-param route: /product/:category/:id'
  });
});

// QUERY PARAMETERS â€“ search
app.get('/search', (req, res) => {
  const { q = '', page = 1, limit = 10 } = req.query;
  const mockResults = q
    ? [`${q} tutorial`, `${q} docs`, `${q} examples`, `${q} npm`].slice(0, parseInt(limit))
    : [];
  res.json({ query: q, page: parseInt(page), limit: parseInt(limit), results: mockResults });
});

// QUERY PARAMETERS â€“ calculator
app.get('/calculate', (req, res) => {
  const { num1, num2, operation = 'add' } = req.query;
  const n1 = parseFloat(num1), n2 = parseFloat(num2);
  if (isNaN(n1) || isNaN(n2)) {
    return res.status(400).json({ error: 'Please provide valid num1 and num2 query params.' });
  }
  const ops = { add: n1 + n2, subtract: n1 - n2, multiply: n1 * n2, divide: n2 !== 0 ? n1 / n2 : 'undefined' };
  res.json({ num1: n1, num2: n2, operation, result: ops[operation] ?? 'Unknown operation' });
});

// GET FORM PAGE
app.get('/form', (req, res) => {
  res.render('form', { title: 'Submit Form', result: null, error: null });
});

// POST FORM â€“ handle form submission
app.post('/form', (req, res) => {
  const { name, email, age, course } = req.body;
  if (!name || !email) {
    return res.render('form', { title: 'Submit Form', result: null, error: 'Name and Email are required!' });
  }
  res.render('form', {
    title:  'Submit Form',
    error:  null,
    result: { name, email, age: age || 'N/A', course: course || 'N/A', submittedAt: new Date().toLocaleString() }
  });
});

// STUDENTS LIST â€“ EJS loop demo
const students = [
  { id: 1, name: 'Akshat Purohit', branch: 'CSE',  marks: 95 },
  { id: 2, name: 'Priya Sharma',   branch: 'ECE',  marks: 88 },
  { id: 3, name: 'Rahul Gupta',    branch: 'CSE',  marks: 92 },
  { id: 4, name: 'Neha Singh',     branch: 'IT',   marks: 85 },
  { id: 5, name: 'Aditya Verma',   branch: 'MECH', marks: 79 },
];

app.get('/students', (req, res) => {
  const avg = (students.reduce((s, st) => s + st.marks, 0) / students.length).toFixed(2);
  res.render('students', { title: 'Student List', students, avg });
});

// ABOUT â€“ static EJS page
app.get('/about', (req, res) => {
  res.render('about', {
    title: 'About This App',
    stack: ['Node.js', 'Express.js', 'EJS', 'Nodemon', 'NPM'],
    nodeVersion:    process.version,
    platform:       process.platform,
    uptime:         Math.floor(process.uptime()) + 's',
    expressVersion: require('./node_modules/express/package.json').version
  });
});

// 404 HANDLER â€“ must be last
app.use((req, res) => {
  res.status(404).render('404', { title: '404 â€“ Not Found', url: req.url });
});

// ERROR HANDLER
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

// â”€â”€â”€ 5. START SERVER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
app.listen(PORT, () => {
  console.log('â•”â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•—');
  console.log(`â•‘  Exp 12 â€“ Express server running          â•‘`);
  console.log(`â•‘  URL: http://localhost:${PORT}              â•‘`);
  console.log(`â•‘  Node: ${process.version}                        â•‘`);
  console.log('â•šâ•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•');
});

module.exports = app;
