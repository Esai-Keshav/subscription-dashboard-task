# Subscription Dashboard Task

This is a full-stack subscription dashboard application built with the MERN stack (MongoDB, Express, React, Node.js) and managed as a monorepo.

## Tech Stack

**Backend:**
- Node.js
- Express
- MongoDB (with Mongoose)
- JSON Web Tokens (JWT) for authentication
- bcryptjs for password hashing
- Joi for validation

**Frontend:**
- React (with Vite)
- Zustand for state management
- React Router for routing
- Tailwind CSS for styling
- Axios for API calls

## Project Structure

- `/client`: Frontend React application
- `/server`: Backend Node.js application

## Setup and Run Instructions

### Prerequisites

- Node.js (v14 or later)
- npm
- MongoDB

### Backend Setup

1.  Navigate to the `server` directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `server` directory and add the following environment variables:
    ```
    MONGO_URI=<your_mongodb_connection_string>
    JWT_SECRET=<your_jwt_secret>
    ```
4.  Seed the database with sample data (optional):
    ```bash
    npm run data:import
    ```
5.  Start the backend server:
    ```bash
    npm start
    ```
    The server will run on `http://localhost:5000`.

### Frontend Setup

1.  Navigate to the `client` directory:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the frontend development server:
    ```bash
    npm run dev
    ```
    The frontend will be available at `http://localhost:5173`.

## Available Scripts

### Server

- `npm start`: Starts the server with `nodemon` for development.
- `npm run data:import`: Seeds the database with sample plans and users.
- `npm run data:destroy`: Clears the database.

### Client

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the production-ready application.
- `npm run preview`: Previews the production build locally.
