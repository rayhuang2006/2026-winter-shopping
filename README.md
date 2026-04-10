# Inspiration Cat Cinema - E-commerce Platform

## Technology Stack
- Frontend: Vue 3, Tailwind CSS, Pinia
- Backend: Node.js (Express.js)
- Database: SQLite

## Core Features
- Authentication: Secure JWT-based user registration and login flows, including access control segmentation between standard users and administrators.
- Product Catalog: A dynamic shopping interface supporting immediate DOM rendering, category-based filtering, and real-time database querying.
- Cart Management: A fully functional shopping cart interface allowing users to dynamically add products, view real-time price accumulations, and execute checkout procedures securely.
- Interactive UI: A specialized retro Art Deco graphical interface, featuring custom tactile stylings alongside advanced guided user tutorials.

## Setup Instructions

Ensure Node.js and npm are installed on your environment prior to initialization.

### Backend Setup
1. Navigate to the backend directory:
   cd backend
2. Install dependencies:
   npm install
3. Start the Express server:
   npm run start
   The backend will continuously run on the specified local port.

### Frontend Setup
1. Navigate to the frontend directory:
   cd frontend
2. Install dependencies:
   npm install
3. Start the development server:
   npm run serve
   The frontend can be accessed via the local network address provided in the terminal output.

## Docker Setup (Alternative)

If you have Docker and Docker Compose installed, you can run the entire stack with a single command:

1. Build and start the containers:
   ```bash
   docker compose up --build
   ```
2. Access the application:
   - Frontend: [http://localhost:8080](http://localhost:8080)
   - Backend: [http://localhost:3542](http://localhost:3542)

The database (`shopping.db`) is persisted in the `backend` directory.
