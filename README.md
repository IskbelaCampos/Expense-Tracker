# Expense Tracker API

REST API using JavaScript and Express, with layered architecture, JWT authentication, MongoDB connection, Swagger documentation, and unit tests.

## Architecture

The project uses a layered structure:

- `src/routes`: endpoint declarations
- `src/controllers`: request/response handling
- `src/services`: business rules
- `src/models`: MongoDB models with Mongoose
- `src/middleware`: reusable middleware (auth and error handling)
- `src/config`: configuration modules (database)

## Technologies

- Node.js + Express
- MongoDB + Mongoose
- JWT (`jsonwebtoken`)
- Swagger (`swagger-ui-express` + `yamljs`)
- Dotenv

## Getting started

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment variables

Create `.env` based on `.env.example`.

Example:

```env
NODE_ENV=development
PORT=3000
BASE_URL=http://localhost:3000
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
JWT_SECRET=change-me
JWT_EXPIRES_IN=1d
```

### 3) Run the API

Static start:

```bash
npm start
```

Development start (auto-reload):

```bash
npm run dev
```

## Main endpoints

- `GET /api/health`
- `POST /users/register`
- `POST /api/auth/login`
- `GET /api-docs` (Swagger UI)

### User registration rules (`POST /users/register`)

- Required fields: `name`, `email`, `password`
- Password minimum length: 8 characters
- Email must be unique
- Password is stored as hash
- User status starts as `active` by default

Expected responses:

- `201`: returns created user id (`{ "id": "..." }`)
- `400`: returns invalid fields list for validation errors
- `409`: returns message when email is already in use

## Swagger

The OpenAPI specification file is located at `swagger.yaml`.

With the server running, access:

- `http://localhost:3000/api-docs`

## Unit tests

Run all unit tests:

```bash
npm test
```

Or:

```bash
npm run test:unit
```

## Next steps

- Add expense domain entities and endpoints
- Add validation layer
- Add automated tests
- Add CI pipeline with GitHub Actions
- Configure Vercel deployment
