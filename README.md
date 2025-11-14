# Carbon Tracker - MERN Stack Application

A full-stack web application for tracking carbon footprints using AI-powered analysis, built with the MERN stack (MongoDB, Express, React, Node.js) and JWT authentication.

## Features

- 🌱 **Carbon Footprint Tracking**: Analyze activities using Cohere AI
- 🏆 **Leaderboard**: Compete with other users for the lowest carbon footprint
- 🔐 **JWT Authentication**: Secure sign up and login with bcrypt password hashing
- 📊 **AI-Powered Insights**: Get personalized recommendations for reducing your carbon footprint

## Tech Stack

- **Frontend**: React, React Router
- **Backend**: Express.js, Node.js
- **Database**: MongoDB with Mongoose
- **AI**: Cohere API
- **Authentication**: JWT with bcrypt password hashing

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Cohere API key (free tier available)

## Setup Instructions

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all dependencies (server + client)
npm run install-all
```

### 2. Configure Environment Variables

#### Backend (.env in server folder)

Create `server/.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/carbon-tracker
JWT_SECRET=your-secret-key-change-in-production
COHERE_API_KEY=your-cohere-api-key
COHERE_MODEL=command-a-03-2025
```

**Important:** Change `JWT_SECRET` to a strong random string in production!

#### Frontend (.env in client folder)

Create `client/.env` file (optional, defaults are set):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Cohere API Setup

1. Go to https://cohere.com and sign up for a free account
2. Navigate to https://dashboard.cohere.com/api-keys
3. Create a new API key
4. Copy the key to `server/.env` as `COHERE_API_KEY`
5. (Optional) Set `COHERE_MODEL` to use a specific model (default: `command-a-03-2025`)
   - Options: `command-a-03-2025` (recommended), `command-r-08-2024`, `command-r-plus-08-2024`

### 4. MongoDB Setup

- **Local**: Make sure MongoDB is running on your machine
- **Atlas**: Use your MongoDB Atlas connection string in `MONGODB_URI`

### 5. Run the Application

```bash
# Run both server and client concurrently
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
carbon-tracker-mern/
├── server/
│   ├── index.js              # Express server
│   ├── models/               # MongoDB models
│   │   ├── User.js
│   │   └── CarbonEntry.js
│   ├── routes/                # API routes
│   │   ├── auth.js
│   │   ├── carbon.js
│   │   └── leaderboard.js
│   └── middleware/
│       └── auth.js           # JWT authentication middleware
├── client/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/            # Page components
│   │   ├── App.js
│   │   └── index.js
│   └── public/
└── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create a new user account
- `POST /api/auth/login` - Login with email and password
- `GET /api/auth/me` - Get current user profile (requires auth)

### Carbon Tracking
- `POST /api/carbon/analyze` - Analyze carbon footprint (requires auth)
- `GET /api/carbon/history` - Get user's carbon history (requires auth)

### Leaderboard
- `GET /api/leaderboard` - Get top users by lowest carbon footprint

## Pages

1. **Home** (`/`) - Landing page with feature overview
2. **Carbon Tracker** (`/tracker`) - Input activities and get AI analysis
3. **Leaderboard** (`/leaderboard`) - View rankings of users
4. **Login** (`/login`) - User login page
5. **Signup** (`/signup`) - User registration page

## Development

- `npm run dev` - Run both server and client
- `npm run server` - Run only the backend server
- `npm run client` - Run only the frontend client

## License

ISC

