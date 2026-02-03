import express from "express";
import { SUCCESS, FAIL, ERROR } from "./Utils/StatusText.js";
import "dotenv/config";

let users = [
  {
    id: 1,
    name: "Ahmed",
    age: 25,
    role: "user",
  },
  {
    id: 2,
    name: "Sara",
    age: 30,
    role: "admin",
  },
  {
    id: 3,
    name: "Mohamed",
    age: 28,
    role: "user",
  },
  {
    id: 4,
    name: "Fatima",
    age: 35,
    role: "admin",
  },
  {
    id: 5,
    name: "Ali",
    age: 22,
    role: "user",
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
  const { name, role, age } = req.body;

  if (!name || !role || !age) {
    return res.status(400).json({
      status: FAIL,
      message: "name, age and role are required",
    });
  }

  let NewUser = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    name,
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

App.listen(`${process.env.PORT}`, () => {
  console.log(`the server is running on port ${process.env.PORT}`);
});
