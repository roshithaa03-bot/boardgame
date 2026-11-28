# 🎲 Board Game Hub

A full-stack web application for tabletop board game discovery, search, catalog management, and bookmarking. Built for a college engineering group project.

---

## 👥 Team Module Breakdown
| Role | Member | Responsibilities | Core Technologies |
|---|---|---|---|
| Frontend | **Member 1** | Home page, Game listing, Search, Category filter, Details page, UI navigation | HTML5, CSS3, JavaScript (ES6+), Bootstrap 5 |
| Game Backend | **Member 2** | Game Management, Add/Update/Delete games, View details, Search & Filter REST APIs | Java, Spring Boot, Spring MVC, REST APIs |
| User Authentication | **Member 3** | Registration, Login/Logout, Auth, Role-based authorization, Profile management | Java, Spring Boot, Spring Security, JWT |
| Database & Testing | **Member 4 (You)** | Database Design, Table Management (Users, Games, Favorites), DB Connectivity, Unit & Integration Testing | MySQL, Spring Data JPA, JUnit 5, Mockito, Postman |
| DevOps & CI/CD | **Member 5** | Git version control, GitHub repository, Maven automation, Jenkins, Docker, Kubernetes | Git, GitHub, Maven, Jenkins, Docker, K8s |

---

## 🗄️ Database Architecture (Member 4 Focus)
- **Database Name**: `board_game_hub`
- **Tables**:
  1. `roles`: Security roles (`ROLE_ADMIN`, `ROLE_USER`)
  2. `users`: User profiles with unique username and email constraints
  3. `user_roles`: Many-to-Many junction table linking users and roles
  4. `categories`: Board game genres (`Strategy`, `Family`, `Cooperative`, `Party`, `Adventure`)
  5. `games`: Main catalog with foreign key to `categories`, player counts, playtime, complexity, rating, price
  6. `favorites`: Junction table linking `users` and `games` with unique constraint `(user_id, game_id)` and cascade deletion
- **SQL Scripts**:
  - `database/schema.sql` (DDL with table definitions, constraints, indexes)
  - `database/seed_data.sql` (Initial realistic dataset)
  - `database/crud_queries.sql` (Complete CRUD, JOIN, and aggregation queries)
  - `database/Board_Game_Hub_Postman_Collection.json` (Postman test suite)

---

## 🚀 Quick Start Guide

### Option A: Run with MySQL (Production Profile)
1. Ensure your local MySQL service is running.
2. Open MySQL Workbench or terminal and execute:
   ```sql
   SOURCE database/schema.sql;
   SOURCE database/seed_data.sql;
   ```
3. Update `src/main/resources/application.properties` with your MySQL password:
   ```properties
   spring.datasource.password=your_mysql_password
   ```
4. Start the application:
   ```bash
   mvn spring-boot:run
   ```

### Option B: Zero-Config In-Memory Mode (H2 Profile)
Run immediately without requiring MySQL to be pre-installed or running:
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=h2
```

5. Open your web browser:
   - **Frontend Application**: [http://localhost:8080/index.html](http://localhost:8080/index.html)
   - **H2 In-Memory Console** (when running H2 profile): [http://localhost:8080/h2-console](http://localhost:8080/h2-console)
     - JDBC URL: `jdbc:h2:mem:board_game_hub`
     - User: `sa`
     - Password: *(leave blank)*

---

## 🧪 Testing Suite (Member 4 Focus)
Run all automated unit and integration tests:
```bash
mvn test
```
Tests included:
- `GameRepositoryTest`: Verifies JPA queries, custom filters, and database constraints.
- `UserRepositoryTest`: Verifies user registration integrity and uniqueness checks.
- `GameServiceTest`: Verifies business logic and service isolation using **Mockito**.
- `GameControllerTest`: Verifies REST API endpoints using **MockMvc**.

---

## 🌿 Git Workflow (Member 4)
Work was developed on branch `database`:
```bash
# Verify current branch
git status

# Commit changes
git add .
git commit -m "feat(database): complete schema, JPA entities, repositories, CRUD queries, tests and UI integration"

# Push to your GitHub branch
git remote add origin https://github.com/<your-username>/board-game-hub.git
git push -u origin database
```
