# Subscription Tracker API

A REST API for tracking subscriptions with automated email reminders before renewal dates.

## Features
- User authentication with JWT
- CRUD operations for subscriptions
- Automated email reminders (7, 5, 2, 1 days before renewal)
- Rate limiting and bot detection with Arcjet
- Background workflows with Upstash QStash

## Tech Stack
- Node.js / Express
- MongoDB / Mongoose
- Upstash Workflow (QStash)
- Arcjet (security)
- Nodemailer (emails)

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB
- Upstash account
- Arcjet account

### Installation

1. Clone the repo
   git clone https://github.com/Maha-Azzouni/Subscription-Tracker.git

2. Install dependencies
   npm install

3. Create .env.development.local and add:
   PORT=5500
   NODE_ENV=development
   DB_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRES_IN=1d
   ARCJET_KEY=your_arcjet_key
   ARCJET_ENV=development
   QSTASH_TOKEN=your_qstash_token
   QSTASH_URL=your_qstash_url
   SERVER_URL=http://localhost:5500
   EMAIL_ADDRESS=your_email
   EMAIL_PASSWORD=your_app_password

4. Run the server
   npm run dev

## API Endpoints

### Auth
- POST /api/v1/auth/sign-up
- POST /api/v1/auth/sign-in
- POST /api/v1/auth/sign-out

### Users
- GET /api/v1/users
- GET /api/v1/users/:id
- PUT /api/v1/users/:id
- DELETE /api/v1/users/:id

### Subscriptions
- GET /api/v1/subscriptions
- POST /api/v1/subscriptions
- GET /api/v1/subscriptions/:id
- PUT /api/v1/subscriptions/:id
- DELETE /api/v1/subscriptions/:id
- PUT /api/v1/subscriptions/cancel/:id
- GET /api/v1/subscriptions/user/:id
- GET /api/v1/subscriptions/upcoming-renewals
