# Assignment 2 - Personal Portfolio Management System

**Name:** Dauren<br>
**Group:** SE-2514

## Objective

A backend for portfolio information: people's profiles and their skills. It is written with Node.js and Express and split into models, controllers and routes. There is no frontend, everything is tested in Postman.

## How to run

```
npm install
npm start
```

The server runs on http://localhost:3000. Data is stored in arrays, so it goes back to the initial values after a restart.

## Endpoints

| Method | URL | What it does |
|---|---|---|
| GET | /api/profiles | all profiles |
| GET | /api/profiles/:id | one profile |
| POST | /api/profiles | create a profile |
| PUT | /api/profiles/:id | update a profile |
| DELETE | /api/profiles/:id | delete a profile and its skills |
| GET | /api/skills | all skills |
| GET | /api/skills/:id | one skill |
| POST | /api/skills | add a skill |
| PUT | /api/skills/:id | update a skill |
| DELETE | /api/skills/:id | delete a skill |

`GET /api/error-test` always fails. It is only there to check the 500 response.

Body for creating or updating a profile (all fields are required):

```json
{
  "name": "Timur",
  "email": "timur@example.com",
  "title": "QA Engineer",
  "bio": "Tests web applications"
}
```

Body for a skill:

```json
{
  "profileId": 1,
  "name": "Docker",
  "level": "Beginner"
}
```

Errors look like this: `{ "error": "Profile not found" }`

## Steps

### Step 1. Project setup

Created the project with `npm init -y` and installed Express with `npm install express`. The server is in `app.js`, it listens on port 3000 and reads JSON with `express.json()`.

![Server is running](screenshots/01-server.png)

### Step 2. MVC structure

- `models/` - arrays with data and functions that work with them
- `controllers/` - take data from the request, call the model, send the response
- `routes/` - connect a URL to a controller function
- `middleware/` - logger and validation

![Project structure](screenshots/02-structure.png)

### Step 3. Profile CRUD

**Get all profiles - 200**

![Get all profiles](screenshots/03-get-profiles.png)

**Get one profile - 200**

![Get one profile](screenshots/04-get-profile.png)

**Create a profile - 201**

![Create profile](screenshots/05-create-profile.png)

**Update a profile - 200**

![Update profile](screenshots/06-update-profile.png)

**Delete a profile - 200**

![Delete profile](screenshots/07-delete-profile.png)

### Step 4. Skills

Skills work the same way as profiles. Each skill has a `profileId`, and a skill can't be added to a profile that doesn't exist.

**Get all skills - 200**

![Get skills](screenshots/08-get-skills.png)

**Create a skill - 201**

![Create skill](screenshots/09-create-skill.png)

**Update a skill - 200**

![Update skill](screenshots/10-update-skill.png)

**Delete a skill - 200**

![Delete skill](screenshots/11-delete-skill.png)

### Step 5. Validation and errors

Validation runs before the controller. Other errors go to the error handler at the end of `app.js`.

**Missing field - 400**

![Missing field](screenshots/12-missing-field.png)

**Broken JSON - 400**

![Broken JSON](screenshots/13-broken-json.png)

**Profile doesn't exist - 404**

![Profile not found](screenshots/14-profile-not-found.png)

**Unknown route - 404**

![Unknown route](screenshots/15-unknown-route.png)

**Server error - 500**

![Server error](screenshots/16-server-error.png)

## Summary

TODO: write 4-6 sentences yourself
