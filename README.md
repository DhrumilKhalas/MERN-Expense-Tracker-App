# Expense Tracker (MERN Stack)

A full-stack **expense tracker** built with the **MERN stack** (MongoDB, Express, React and Node.js). Users register, log in and record their expenses with an amount, description and date, then see every transaction in a table and their spending grouped **month by month** for the current year.

## Features

- **Register and log in** with passwords hashed by bcrypt, JWT authentication through **Passport.js** (`passport-jwt`) and the token stored in a cookie with `js-cookie`
- **Add, edit and delete transactions** with an amount, a description and a date picked from a Material UI date picker
- **Transactions table** with the newest entries first and edit and delete buttons on each row
- **Monthly expense summary** built with a MongoDB aggregation pipeline, showing each month's total with an expandable list of that month's transactions
- **Private data:** every transaction belongs to its user, and the API only lets users view, edit or delete their own
- **Route guards** that send guests to the login page and logged-in users away from login and register, plus a 404 page

## API endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Create an account |
| POST | `/auth/login` | Public | Log in and get a JWT |
| GET | `/user` | Logged-in user | Get the current user |
| GET | `/transaction` | Logged-in user | Get all of your transactions and this year's monthly totals |
| POST | `/transaction` | Logged-in user | Add a transaction |
| PUT | `/transaction/:id` | Logged-in user | Edit one of your transactions |
| DELETE | `/transaction/:id` | Logged-in user | Delete one of your transactions |

Protected routes need the token in the header: `Authorization: Bearer <token>`.

## Tech stack

**Frontend:** React 18, Redux Toolkit, React Router, Material UI (with MUI X date pickers), Day.js, js-cookie

**Backend:** Node.js, Express, MongoDB with Mongoose (including aggregation), Passport.js with passport-jwt, JSON Web Tokens, bcrypt, CORS, dotenv

## How to run

**Prerequisites:** Node.js and a MongoDB database (local or free on [MongoDB Atlas](https://www.mongodb.com/atlas)).

1. **Backend:** create `backend/.env`:

```env
PORT=5000
MONGODB_URI=<your MongoDB connection string>
JWT_SECRET_KEY=<any long random string>
```

Then start the server:

```bash
cd backend
npm install
npm run dev    # or: npm start
```

2. **Frontend:** in a second terminal:

```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000` and calls the backend at `http://localhost:5000`.

## Project structure

```
backend/
  controllers/   Auth, user and transaction logic (including the monthly aggregation)
  models/        Mongoose schemas: User and Transaction
  routes/        Auth, user and transaction routes
  config/        MongoDB connection and Passport JWT strategy
frontend/src/
  pages/         Home, login, register and 404
  components/    Header, transaction form, transactions table, monthly expense summary and loader
  Redux/         Store and auth slice
  utils/         Route guards for logged-in users (CheckAuth) and guests (Guest)
```
