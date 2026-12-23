# Assignment 2 - Personal Portfolio Management System

**Name:** Daurenbek Anuar<br>
**Group:** SE-2514

## Objective

A backend on Node.js and Express that stores profiles and their skills. There is no frontend, all requests are tested in Postman.

## How to run

```
npm install
npm start
```

The server runs on http://localhost:3000. Data is stored in arrays and resets after a restart.

## Endpoints

| Method | Profiles | Skills |
|---|---|---|
| GET all | /api/profiles | /api/skills |
| GET one | /api/profiles/:id | /api/skills/:id |
| POST | /api/profiles | /api/skills |
| PUT | /api/profiles/:id | /api/skills/:id |
| DELETE | /api/profiles/:id | /api/skills/:id |

Profile fields: `name`, `email`, `title`, `bio`. Skill fields: `profileId`, `name`, `level`. All of them are required.

## Step 1. Server

Express server in `app.js`, port 3000, JSON is parsed with `express.json()`.

![Server](screenshots/01-server.png)

## Step 2. MVC structure

Models keep the data, controllers handle requests, routes connect URLs to controllers. Validation and the logger are in `middleware`.

![Structure](screenshots/02-structure.png)

## Step 3. Profiles

**Get all - 200**

![Get all profiles](screenshots/03-get-profiles.png)

**Get one - 200**

![Get one profile](screenshots/04-get-profile.png)

**Create - 201**

![Create profile](screenshots/05-create-profile.png)

**Update - 200**

![Update profile](screenshots/06-update-profile.png)

**Delete - 200**

![Delete profile](screenshots/07-delete-profile.png)

## Step 4. Skills

Each skill belongs to a profile through `profileId`.

**Get all - 200**

![Get all skills](screenshots/08-get-skills.png)

**Create - 201**

![Create skill](screenshots/09-create-skill.png)

**Update - 200**

![Update skill](screenshots/10-update-skill.png)

**Delete - 200**

![Delete skill](screenshots/11-delete-skill.png)

## Step 5. Errors

Every error is returned as JSON. `/api/error-test` is a test route that always gives 500.

**Missing field - 400**

![Missing field](screenshots/12-missing-field.png)

**Broken JSON - 400**

![Broken JSON](screenshots/13-broken-json.png)

**Profile not found - 404**

![Profile not found](screenshots/14-profile-not-found.png)

**Unknown route - 404**

![Unknown route](screenshots/15-unknown-route.png)

**Server error - 500**

![Server error](screenshots/16-server-error.png)

## Summary

At first I didn't really understand the task and how to work with Postman, and it took me some time to figure it out. It was also confusing that my changes didn't appear after I edited the data. Node.js reads the files only when it starts, so the server has to be restarted.

Next I would add a database, so the data is not lost after a restart, and a search by name.
