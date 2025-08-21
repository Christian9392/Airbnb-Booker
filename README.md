
This project uses React + Next.js for the frontend, and Node.js + Express.js for the backend. You must run both backend and frontend at the same time for the whole project to work.

Commands to run the frontend:
- cd frontend (change to frontend directory)
- npm install (install necessary packages)
- npm run dev (run the application)
- visit localhost:3000 on your browser

Commands to run the backend:
- open another terminal (whilst frontend is already running)
- cd backend (change to backend directory)
- npm install (install necessary packages)
- nodemon server.js (run server.js through nodemon)
Optional: visit localhost:3001/api/property-types to find all property types for example. this works with other routes, check server.js for other routes.

Database configuration is in backend/server.js which shows the mongoDB connection link and password