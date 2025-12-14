# Sweet Shop — Backend scaffold

This workspace contains a minimal Spring Boot backend scaffold for the Sweet Shop Management System kata.

Overview

- Backend: Spring Boot (Java 17), MongoDB (Atlas recommended)
- Endpoints: Auth (register/login), Sweets CRUD, Purchase/Restock

Quick start (backend)

1. Set environment variables for MongoDB Atlas and JWT secret:

```powershell
setx MONGODB_URI "your_mongodb_atlas_connection_string"
setx JWT_SECRET "a_long_secret_key_for_jwt"
```

2. Run the backend (from `backend` directory):

```powershell
mvn spring-boot:run
```

What's included

- `backend/pom.xml` — Maven build file with Spring Boot and JWT deps
- `backend/src/main/java/com/sweetshop` — application, controllers, models, repos, basic security
- `backend/src/main/resources/application.properties` — placeholders for `MONGODB_URI` and `JWT_SECRET`

Next steps

- Implement JWT filter and secure endpoints properly (currently httpBasic placeholder)
- Add tests (unit + integration) following TDD
- Scaffold React frontend in `frontend/` using `create-react-app` or Vite

My AI Usage

- I used an AI assistant to scaffold the initial backend files and provide JWT utility code. All generated code was reviewed and adapted manually.
