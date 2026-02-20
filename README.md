# Arena Backend

A production-ready REST API for the Arena Platform built with **TypeScript**, **Express.js**, **Prisma ORM**, **PostgreSQL**, and **Zod** validation.

### Prerequisites

- Node.js v18+
- PostgreSQL (running locally or via Docker)
- npm or yarn

### 1. Clone & Install

```bash
git clone https://github.com/AbhinavBangar1/arena-backend.git
cd arena-backend
npm install
```

### 2. Environment Setup

```bash
cp .env.example .env
```

Edit `.env` with your actual values:

### 3. Database Setup

```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations to create tables
npm run prisma:migrate
```

### 4. Start the Server

```bash
npm run dev
```

Server runs at: `http://localhost:3000`

---

## API Reference

### Health Check

```
GET /health
```

---

### User Endpoints

#### Register
```
POST /api/users/register
Content-Type: application/json

{
  "name": "test",
  "email": "test@example.com",
  "password": "Password123"
}
```

#### Login
```
POST /api/users/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "Password123"
}
```

#### Get Profile (Protected)
```
GET /api/users/profile
Authorization: Bearer <token>
```

---

### Arena Endpoints

#### Create Arena (Protected)
```
POST /api/arenas
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Championship Arena",
  "description": "The ultimate battle ground for champions",
  "maxPlayers": 10
}
```

#### List Arenas (Public)
```
GET /api/arenas?page=1&limit=10&status=OPEN
```

| Query Param | Type    | Description                      |
|-------------|---------|----------------------------------|
| page        | number  | Page number (default: 1)         |
| limit       | number  | Items per page (default: 10)     |
| status      | string  | Filter by status: OPEN/FULL/CLOSED |

#### Get Arena by ID (Public)
```
GET /api/arenas/:id
```

#### Join Arena (Protected)
```
POST /api/arenas/:id/join
Authorization: Bearer <token>
```

---

## Response Format

All responses follow a consistent structure:

**Success:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Something went wrong",
  "errors": [ ... ]
}
```

---

## Database Schema

```prisma
model User {
  id        String   @id @default(uuid())
  name      String
  email     String   @unique
  password  String   (bcrypt hashed)
}

model Arena {
  id          String      @id @default(uuid())
  title       String
  description String
  maxPlayers  Int
  status      ArenaStatus (OPEN | FULL | CLOSED)
  creatorId   String      (FK → User)
}

model ArenaParticipant {
  id       String   @id @default(uuid())
  userId   String   (FK → User)
  arenaId  String   (FK → Arena)
  @@unique([userId, arenaId])
}
```

---

## Business Rules

- Passwords are hashed using **bcrypt** (12 rounds)
- JWT tokens expire in 7 days by default
- Arena creators **cannot join** their own arena
- Users **cannot join** the same arena twice
- Arena status automatically changes to **FULL** when max capacity is reached
- CLOSED arenas reject new participants

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| TypeScript | Type-safe JavaScript |
| Express.js | HTTP server & routing |
| Prisma ORM | Type-safe database access |
| PostgreSQL  | Relational database |
| Zod         | Schema validation |
| bcryptjs    | Password hashing |
| jsonwebtoken | JWT authentication |
