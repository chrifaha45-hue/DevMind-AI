# DevMind AI 

**DevMind AI** is a personal project focused on building a backend foundation for an AI-powered application.

The project is currently under development as part of my journey in Backend Engineering.

##  Tech Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- pg (Node.js PostgreSQL client)
- dotenv
- Helmet
- CORS

##  Backend Architecture

The project follows a layered architecture:

```text
Routes
   ↓
Controllers
   ↓
Services
   ↓
Repositories
   ↓
PostgreSQL
```

### Implemented Features

- Express server setup
- TypeScript configuration
- PostgreSQL database connection using connection pooling
- Database health check endpoint
- Users API endpoint
- Separation of Routes, Controllers, Services and Repositories
- Database query integration
- Basic API response structure

##  Current API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API information |
| GET | `/api/health` | API and database health check |
| GET | `/api/users` | Retrieve users from PostgreSQL |

## 📁 Project Structure

```text
src/
├── config/
│   └── database.ts
├── controllers/
├── middlewares/
├── repositories/
├── routes/
├── services/
├── utils/
└── server.ts
```

##  Roadmap

- [x] Backend environment setup
- [x] PostgreSQL integration
- [x] Routes and Controllers
- [x] Services and Repositories
- [x] Users retrieval endpoint
- [ ] Middleware and Error Handling
- [ ] Input Validation
- [ ] Complete CRUD operations
- [ ] Authentication and Authorization
- [ ] API Testing
- [ ] API Documentation
- [ ] AI Integration

##  Project Goal

The goal of DevMind AI is to develop a solid backend foundation and progressively integrate AI-powered capabilities.

**Status:** In Development.

---

Built with ❤️ while learning Backend Engineering.
