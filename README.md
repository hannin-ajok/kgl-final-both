# KGL Groceries LTD Management System

A web-based management system for Karibu Groceries LTD — a wholesale cereal distributor with two branches.

## Tech Stack
- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (JSON Web Tokens)

## Project Structure
```
kgl-groceries/
├── frontend/
│   ├── pages/         # HTML pages per role/feature
│   ├── css/           # Stylesheets
│   └── js/            # Frontend scripts
├── backend/
│   ├── config/        # DB connection, env
│   ├── models/        # Mongoose schemas
│   ├── controllers/   # Business logic
│   ├── routes/        # API endpoints
│   └── middleware/    # Auth & role guards
├── .env.example
└── README.md
```

## User Roles
| Role     | Permissions                                      |
|----------|--------------------------------------------------|
| Manager  | Procurement, Sales, Stock management, Reports    |
| Agent    | Sales only                                       |
| Director | View aggregated sales reports only               |

## Setup
1. Clone the repo
2. `cd backend && npm install`
3. Copy `.env.example` to `.env` and fill in values
4. Run MongoDB locally or provide a MongoDB Atlas URI
5. `npm run dev` to start the server

## API Endpoints
| Method | Endpoint              | Access         |
|--------|-----------------------|----------------|
| POST   | /api/auth/login       | Public         |
| GET    | /api/auth/me          | All logged in  |
| POST   | /api/procurement      | Manager        |
| GET    | /api/procurement      | Manager        |
| POST   | /api/sales            | Manager, Agent |
| GET    | /api/sales            | Manager        |
| POST   | /api/credit           | Manager, Agent |
| GET    | /api/credit           | Manager        |
| GET    | /api/reports/summary  | Director       |
| GET    | /api/reports/branch   | Manager        |
