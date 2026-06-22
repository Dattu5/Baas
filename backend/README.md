# Microservices Backend

A simple microservices backend built with Node.js, Express, MongoDB, Redis, and BullMQ.

## Architecture

```
API Gateway (:3000)
├── User Service         (:3001)
├── Notes Service        (:3002)  ← Redis caching
└── Notification Service (:3003)  ← BullMQ queue
```

## Project Structure

```
backend/
├── config.js                          # Shared configuration
├── package.json
├── api-gateway/
│   └── index.js                       # Proxy + rate limiting
├── user-service/
│   ├── index.js
│   ├── models/User.js
│   └── routes/userRoutes.js
├── notes-service/
│   ├── index.js
│   ├── models/Note.js
│   ├── cache/redisClient.js           # Redis caching layer
│   └── routes/noteRoutes.js
└── notification-service/
    ├── index.js
    ├── models/Notification.js
    ├── queues/notificationQueue.js     # BullMQ producer
    ├── workers/notificationWorker.js   # BullMQ consumer
    └── routes/notificationRoutes.js
```

## Prerequisites

Make sure these are running locally:

- **MongoDB** on `mongodb://localhost:27017`
- **Redis** on `127.0.0.1:6379`

## Setup

```bash
cd backend
npm install
```

## Running

Start all 4 services concurrently:

```bash
npm run dev
```

Or start individually:

```bash
npm run dev:gateway
npm run dev:users
npm run dev:notes
npm run dev:notifications
```

## API Endpoints

All requests go through the **API Gateway** at `http://localhost:3000`.

### Users

| Method | Endpoint           | Description     |
|--------|-------------------|-----------------|
| POST   | /api/users        | Create user     |
| GET    | /api/users        | List all users  |
| GET    | /api/users/:id    | Get user by ID  |

### Notes

| Method | Endpoint           | Description     |
|--------|-------------------|-----------------|
| POST   | /api/notes        | Create note     |
| GET    | /api/notes        | List all notes  |
| GET    | /api/notes/:id    | Get note by ID  |
| PUT    | /api/notes/:id    | Update note     |
| DELETE | /api/notes/:id    | Delete note     |

### Notifications

| Method | Endpoint                | Description                |
|--------|------------------------|----------------------------|
| POST   | /api/notifications/notify | Queue a notification     |
| GET    | /api/notifications      | List all notifications     |

## Testing with cURL

### Create a User

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "age": 25}'
```

### Create a Note (triggers notification)

```bash
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "My First Note", "content": "Hello World!", "userId": "USER_ID_HERE", "tags": ["hello", "first"]}'
```

### Check Notifications

```bash
curl http://localhost:3000/api/notifications
```

## Key Concepts

- **API Gateway**: Single entry point with rate limiting, proxies to downstream services via `fetch()`
- **Redis Caching**: GET requests on Notes are cached for 60s, invalidated on writes
- **BullMQ Queue**: Note creation triggers async notifications processed by a background worker
- **Service Communication**: All inter-service calls use native `fetch()` with `async/await`
