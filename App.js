import express from "express";
import { SUCCESS, FAIL, ERROR } from "./Utils/StatusText.js";
import "dotenv/config";
import { router } from "./Routes/ auth.routes.js";
export let users = [
  {
    id: 1,
    username: "Hamza",
    age: 22,
    email: "admin@example.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeCjLd7iJbR5JqK8q6nX8QrQrHl0Y9X9G", // password: admin123,
    role: "user",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: 2,
    username: "Ali",
    age: 24,
    email: "user@example.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeCjLd7iJbR5JqK8q6nX8QrQrHl0Y9X9G", // password: user123,

    role: "admin",
    createdAt: new Date("2024-01-02"),
  },
];
const App = express();
App.use(express.json());

App.get("/api/users", (req, res) => {
  res.json({
    status: SUCCESS,
    data: {
      users,
    },
  });
});

App.post("/api/users", (req, res) => {
  const { username, email, password, role, age } = req.body;

  if (!username || !role || !age || !email || !password) {
    return res.status(400).json({
      status: FAIL,
      message: "Some required data is missing",
    });
  }

  let NewUser = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    username,
    age,
    role,
  };

  users.push(NewUser);

  res.status(201).json({
    status: SUCCESS,
    data: {
      user: NewUser,
    },
  });
});

App.use("/api/auth", router);

App.listen(`${process.env.PORT}`, () => {
  console.log(`the server is running on port ${process.env.PORT}`);
});
