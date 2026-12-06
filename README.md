# A16: End-to-End Flow - Student Register

### Student Name: [Yalvily]

## Purpose
This project demonstrates the end-to-end data flow between the Front-end (HTML/CSS/JS), Back-end Server (Node.js & Express), and Database (MongoDB Atlas).

## API Endpoints
- **GET /api/status** : Check server and database connection status.
- **POST /api/students** : Save a new student record.
- **GET /api/students** : Retrieve all saved students.

## How to Run the Project
1. Clone this repository.
2. Navigate to the backend folder: `cd backend`
3. Install dependencies: `npm install`
4. Create a `.env` file based on `.env.example` and add your MongoDB connection string.
5. Start the server: `node --env-file=.env server.js`
6. Open `frontend/index.html` in your web browser.