<<<<<<< HEAD
# Board Game Hub

## Project Overview

Board Game Hub is a web application that allows users to explore board games, search for games, browse different categories and view detailed information about individual games.

## Technologies Used

- Frontend: HTML, CSS, JavaScript, Bootstrap
- Backend: Java Spring Boot
- Database: To be finalized by the team

## Main Features

- Browse available board games
- Search for board games
- Filter games by category
- View individual game details
- User registration and login

## Team Responsibilities

| Member | Responsibility |
|---|---|
| Member 1 | Frontend Development |
| Member 2 | Game API / Backend Development |
| Member 3 | User Authentication |
| Member 4 | Database Design and Management |
| Member 5 | GitHub and Project Integration |

## Project Structure

- `frontend/` – Frontend application
- `backend/` – Spring Boot application
- `database/` – Database scripts
- `docs/` – Project documentation

## Project Status

Development in progress.
## Deployment (Render)

This project is configured for a quick demo deployment using Render's Docker web service.


1. Push the `integration` branch to GitHub.
2. Open Render and choose **New → Blueprint**.
3. Connect the GitHub repository `board-game` and select the `integration` branch.
4. Render reads the root `render.yaml`; review and deploy the `board-game-hub` service.
5. Wait for the Docker build and deployment to finish. Open the generated `onrender.com` URL.

The deployed demo uses an in-memory H2 database seeded by `backend/src/main/resources/data.sql`.
**Demo data is not durable**: it resets when the service restarts or redeploys. For persistent user data, configure a managed MySQL database and deploy with the `mysql` Spring profile using `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD`.

The Docker build uses Java 17 and Maven, and the web app is served from Spring Boot's `src/main/resources/static` directory.
=======
# boardgame
>>>>>>> a39ad70df323bc8693ec56cb650faeb7c9bbe5f9
