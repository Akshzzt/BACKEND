# Experiment 13A – MongoDB and Express Authentication

## Summary
A persistent user authentication service built with Express, Mongoose, and MongoDB. Implements bcrypt password hashing, session-based state management, protected dashboard routes, and password projection exclusions.

## Files
- [`server.js`](server.js): Express server, Mongoose schemas, auth routes, and dashboard views
- [`package.json`](package.json): Dependencies and scripts

## How to Run
Ensure a local MongoDB instance (`mongod`) is running on port `27017`, then:
```bash
npm install
npm run dev
```
The service will listen on **http://localhost:4000**.

## Output Preview
![Exp13A Output](../screenshots/exp13a_output.jpg)
