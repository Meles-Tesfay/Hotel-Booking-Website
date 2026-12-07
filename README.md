# Hotel Booking Website

A full-stack hotel and room booking platform built with React, Express, MongoDB, Clerk authentication, Cloudinary image storage, and Stripe payments. Guests can browse and filter rooms, check availability, book stays, and pay online, while hotel owners can register properties, manage room listings, and track bookings and revenue from a dedicated dashboard.

## Features

### Guest Experience
- **Authentication**: Sign up and sign in via Clerk.
- **Room Discovery**: Browse featured destinations, recommended hotels, and filterable room listings (`/rooms`).
- **Room Details & Availability**: View room amenities, gallery images, pricing, and real-time date availability (`/rooms/:id`).
- **Online Payments**: Secure checkout powered by Stripe with payment verification and email confirmation via Nodemailer.
- **Booking Management**: View upcoming and past reservations in `/my-bookings`.

### Hotel Owner Dashboard (`/owner`)
- **Hotel Registration**: Register a hotel property to unlock owner tools.
- **Dashboard Analytics**: Track total bookings, revenue, and recent reservations.
- **Room Management**: Add new rooms with up to 4 images uploaded to Cloudinary (`/owner/add-room`) and toggle room availability (`/owner/list-room`).

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 7, Tailwind CSS v4, React Router v7, Axios, React Hot Toast, Clerk (`@clerk/clerk-react`) |
| **Backend** | Node.js, Express 5, Mongoose (MongoDB), Clerk (`@clerk/express`), Svix |
| **Payments & Media** | Stripe, Cloudinary, Multer |
| **Email & Deployment** | Nodemailer, Vercel (`client/vercel.json`, `server/vercel.json`) |

---

## Project Structure

```text
Hotel-Booking-Website/
├── client/                 # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/     # Shared UI & hotelOwner components
│   │   ├── context/        # AppContext
│   │   ├── pages/          # Home, AllRooms, RoomDetail, MyBookings, hotelOwner/*
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vercel.json
├── server/                 # Express + MongoDB backend
│   ├── configs/            # DB, Cloudinary, Nodemailer setup
│   ├── controllers/        # Route & webhook handlers
│   ├── middleware/         # Auth (Clerk) & file upload (Multer)
│   ├── models/             # Mongoose schemas (User, Hotel, Room, Booking)
│   ├── routes/             # API route definitions
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── vercel.json
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB database (local or MongoDB Atlas)
- Accounts/keys for [Clerk](https://clerk.com/), [Cloudinary](https://cloudinary.com/), [Stripe](https://stripe.com/), and an SMTP provider for Nodemailer.

### 1. Clone the repository

```bash
git clone https://github.com/Meles-Tesfay/Hotel-Booking-Website.git
cd Hotel-Booking-Website
```

### 2. Configure the Backend (`server`)

```bash
cd server
npm install
cp .env.example .env
```

Fill in `server/.env` with your credentials:

| Variable | Description |
| --- | --- |
| `PORT` | Server port (defaults to `3000`) |
| `MONGODB_URL` | MongoDB connection string |
| `CURRENCY` | Currency code (e.g., `usd`) |
| `CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_WEBHOOK_SECRET` | Clerk/Svix webhook signing secret |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `SMTP_USER` | SMTP username for Nodemailer |
| `SMTP_PASS` | SMTP password for Nodemailer |
| `SENDER_EMAIL` | Sender email address for booking confirmations |

Start the backend development server:

```bash
npm run server
```

### 3. Configure the Frontend (`client`)

Open a new terminal:

```bash
cd client
npm install
cp .env.example .env
```

Fill in `client/.env`:

| Variable | Description |
| --- | --- |
| `VITE_BACKEND_URL` | Backend API base URL (e.g., `http://localhost:3000`) |
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `VITE_CURRENCY` | Currency symbol shown in the UI (e.g., `$`) |

Start the frontend development server:

```bash
npm run dev
```

---

## Available Scripts

### Client (`client/`)
- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build locally

### Server (`server/`)
- `npm run server` — Start Express server with `nodemon`
- `npm start` — Start Express server with `node`

---

## API Endpoints Overview

| Resource | Method & Path | Auth | Description |
| --- | --- | --- | --- |
| **Health** | `GET /` | Public | API health check |
| **Webhooks** | `POST /api/clerk` | Svix | Sync Clerk user events |
| **Webhooks** | `POST /api/webhooks/stripe` | Stripe | Handle Stripe payment webhooks |
| **Users** | `GET /api/user` | Protected | Get authenticated user data |
| **Users** | `POST /api/user/store-recent-search` | Protected | Save user's recent searched cities |
| **Hotels** | `POST /api/hotels` | Protected | Register a new hotel |
| **Rooms** | `GET /api/rooms` | Public | List available rooms |
| **Rooms** | `POST /api/rooms` | Protected | Create a room (up to 4 images) |
| **Rooms** | `GET /api/rooms/owner` | Protected | List rooms owned by the current user |
| **Rooms** | `POST /api/rooms/toggle-availability` | Protected | Toggle room availability |
| **Bookings** | `POST /api/bookings/check-availability` | Public | Check room availability for dates |
| **Bookings** | `POST /api/bookings/book` | Protected | Create a booking |
| **Bookings** | `GET /api/bookings/user` | Protected | Get current user's bookings |
| **Bookings** | `GET /api/bookings/hotel` | Protected | Get bookings for owner's hotel |
| **Bookings** | `POST /api/bookings/stripe-payment` | Protected | Create a Stripe checkout session |
| **Bookings** | `POST /api/bookings/verify` | Protected | Verify Stripe payment status |
