# AZ Slot Booking API

A beginner-friendly slot booking backend built using Node.js and Express.js.

This project currently provides API endpoints to check server health, view mentors, and view available booking slots. It uses hardcoded sample data for now.

## Requirements

- Node.js 24
- npm

## Setup and Run

Clone the repository:

```bash
git clone https://github.com/tandummy955/az-dev-practice.git
cd az-dev-practice
```

Install dependencies and start the server:

```bash
npm run setup
```

The server will start at:

`http://localhost:3000`

## Run Tests

To execute the automated tests:

```bash
npm test
```

## Available API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/health` | Check server health |
| GET | `/mentors` | Get the list of mentors |
| GET | `/slots` | Get available booking slots |

## Development

To start the server in development mode with automatic restarts:

```bash
npm run dev
```

## Deployment

The application is deployed using Render.

**Live URL:** https://az-slot-booking-vs2h.onrender.com

