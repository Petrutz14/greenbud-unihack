---

# Greenbud: AI-Powered Carbon Footprint Tracker

**Author:** Petru Crăciunoiu 

**Repository:** [github.com/Petrutz14/greenbud-unihack](https://www.google.com/search?q=https://github.com/Petrutz14/greenbud-unihack) 

## Project Overview

Greenbud is a full-stack MERN (MongoDB, Express, React, Node.js) web application developed to quantify environmental impact. By integrating AI-powered analysis, the platform automates the evaluation of carbon footprints based on user activities and provides data-driven insights.

## Core Features

* 
**Automated Carbon Analysis**: Utilizes AI integration to estimate carbon equivalents from raw activity logs in real-time.


* 
**User Analytics Leaderboard**: A competitive ranking system designed to gamify sustainability by displaying users with the lowest environmental impact.


* 
**Secure Authentication**: Implements JSON Web Tokens (JWT) for secure session management and user data protection.


* 
**Activity Tracking**: A persistent system for creating and managing a history of environmental data.



## Technical Stack

* 
**Frontend**: React and Vite.


* 
**Backend**: Node.js and Express.js.


* 
**Database**: MongoDB with Mongoose.


* 
**Security**: JWT (JSON Web Token).


* 
**Styling**: TailwindCSS and DaisyUI.



## Setup and Installation

### 1. Environment Configuration

Create a `.env` file in the server directory with the following variables:

* `PORT`: Server port (e.g., 5000)
* `MONGODB_URI`: Your MongoDB connection string
* `JWT_SECRET`: A secure string for token signing
* `COHERE_API_KEY`: Your API key for AI analysis

### 2. Installation

```bash
# Install dependencies for both server and client
npm install
npm run install-all

```

### 3. Execution

```bash
# Start the development environment
npm run dev

```

## API Endpoints

| Category | Endpoint | Method | Description |
| --- | --- | --- | --- |
| **Auth** | `/api/auth/signup` | POST | Register a new user account. |
| **Auth** | `/api/auth/login` | POST | Authenticate and receive a JWT. |
| **Carbon** | `/api/carbon/analyze` | POST | Submit data for AI-powered analysis. |
| **Global** | `/api/leaderboard` | GET | Retrieve global user rankings. |

---
