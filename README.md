## Zerodha Clone 

StockGame is a Zerodha-inspired trading and investment simulation platform.
It consists of a React frontend, Node.js + Express backend, and a dashboard to visualize trading and investment data.

Frontend: 

1.React.js
2.React Router v6
3.Axios
4.Bootstrap / CSS

## Backend:

1.Node.js
2.Express.js
3.MongoDB
4.JWT Authentication

Dashboard:

1.React / Analytics Dashboard
2.Backend-driven APIs

Prerequisites

->Make sure you have the following installed:
->Node.js >= 18.x
->npm >= 10.x
->MongoDB (Local or Atlas)
->Git

Backend Setup:
1. Move to backend directory:
cd backend

2. Install dependencies:
npm install

3. Create .env file inside backend/:
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_jwt_secret

4. Start backend server:
npm start

Backend will run on:
http://localhost:3002


## Frontend Setup:

1. Move to frontend directory:
cd frontend

2. Install dependencies:
npm install

3. Start frontend server:
npm start

Frontend will run on:
http://localhost:3001


## Connecting Dashboard to Frontend

The dashboard fetches live trading and analytics data from the backend APIs.

API Communication

->Frontend & Dashboard both consume backend APIs:

http://localhost:3002/api/*

-> Axios Example
axios.get("http://localhost:3002/api/trades", {
  withCredentials: true
});

-> Enable CORS in Backend

const cors = require("cors");

app.use(cors({
  origin: ["http://localhost:3001", "http://localhost:3000"],
  credentials: true
}));

-> Open Dashboard from Frontend

window.open("http://localhost:3000", "_blank");


Features

->User Signup & Login (JWT Authentication)

->Zerodha-like Landing Page UI

->Secure Navigation with Protected Routes

->Trading Platform Access (Kite-style flow)

->Dashboard for Investments & Analytics

->React Router v6 based multi-page app

## Deployment

Build Frontend

cd frontend
npm run build


Serve Frontend from Backend (Optional)

app.use(express.static(path.join(__dirname, "../frontend/build")));


## Contributing

1.Fork the repository

2. Create a new branch:

git checkout -b feature-name

3. Commit changes:

git commit -m "Add new feature"

4. Push to GitHub:

git push origin feature-name

5. Open a Pull Request



