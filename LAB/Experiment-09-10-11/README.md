# Experiments 09, 10 & 11 – AJAX, XML, JSON & Node.js HTTP API

## Summary
Demonstrates asynchronous client-server communication using the Fetch API, jQuery `$.ajax`, `DOMParser` for XML, JSON datasets, search/course filtering, and a custom Node.js `http` server serving static assets and `/api/students` / `/api/courses` JSON endpoints.

## Files
- [`server.js`](server.js): Custom Node.js HTTP server (`http://localhost:3000`)
- [`index.html`](index.html), [`style.css`](style.css), [`app.js`](app.js): Student & Course Directory frontend
- [`students.json`](students.json), [`courses.json`](courses.json), [`students.xml`](students.xml): Structured data sources

## How to Run
```bash
node server.js
```
Open **http://localhost:3000** in your browser.

## Output Preview
![Exp09-11 Output](../screenshots/exp09_10_11_output.png)
