# URL Shortener with Analytics

A production-style backend URL shortening service built with **Node.js, Express, PostgreSQL, Redis, JWT authentication, REST APIs, and Docker Compose**.

The project is designed to demonstrate backend engineering concepts including REST API design, authentication, authorization, database indexing, caching, analytics, rate limiting, security, testing, and containerized deployment.

---

## Features

- Create short URLs from long URLs
- Redirect users using compact short codes
- Update existing URLs
- Disable/delete URLs
- URL expiration support
- Redis-based caching for fast redirects
- PostgreSQL persistence
- Click analytics
- Referrer tracking
- Device-type detection
- User-agent tracking
- Hashed IP tracking
- JWT authentication
- Role-based authorization
- Redis-backed rate limiting
- Request validation
- Helmet security headers
- Health-check endpoint
- Dockerized development environment
- PostgreSQL and Redis persistence
- Unit tests
- Integration tests
- Analytics API suitable for a future dashboard

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| PostgreSQL | Primary relational database |
| Redis | URL caching and rate limiting |
| JWT | Authentication |
| bcrypt | Password hashing |
| Zod | Request validation |
| Helmet | HTTP security headers |
| UA Parser | Device/user-agent detection |
| Docker | Containerization |
| Docker Compose | Multi-container development |
| Jest | Testing |
| Supertest | API integration testing |

---

# Architecture

The high-level architecture is:

```text
                    ┌─────────────────────┐
                    │   Client / Browser  │
                    │      / Postman      │
                    └──────────┬──────────┘
                               │
                              HTTPS
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Node.js + Express │
                    │        API          │
                    │                     │
                    │ Auth / Validation   │
                    │ Rate Limiting       │
                    │ Controllers         │
                    │ Services            │
                    └─────────┬───────────┘
                              │
                 ┌────────────┴────────────┐
                 │                         │
                 ▼                         ▼
        ┌────────────────┐       ┌──────────────────┐
        │     Redis      │       │    PostgreSQL    │
        │                │       │                  │
        │ URL Cache      │       │ Users            │
        │ Rate Limits    │       │ URLs             │
        │                │       │ Click Events     │
        └────────────────┘       └──────────────────┘
                 │                         │
                 └────────────┬────────────┘
                              │
                              ▼
                    ┌─────────────────────┐
                    │  Analytics / Stats  │
                    │        API          │
                    └─────────────────────┘

                    