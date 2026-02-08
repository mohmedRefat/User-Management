import express from "express";
import { ERROR, FAIL, SUCCESS } from "../Utils/StatusText.js";
import {
  generateToken,
  comparePass,
  hashPassword,
} from "../Utils/generateWebToken.js";
import { users } from "../App.js";

export const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { id, username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        status: FAIL,
        message: "You must enter username, email and password",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        status: FAIL,
        message: "Password must be at least 6 characters",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        status: FAIL,
        message: "Please enter a valid email",
      });
    }

    const existingUser = users.find(
      (u) => u.username === username || u.email === email,
    );

    if (existingUser) {
      return res.status(409).json({
        status: FAIL,
        message: "Username or email already exists",
      });
    }

    const hashedPass = await hashPassword(password);

    const newUser = {
      id: id || Date.now().toString(), 
      username,
      email,
      password: hashedPass,
      createdAt: new Date(),
    };

    users.push(newUser);
    const token = generateToken(newUser.id, username, email);

    return res.status(201).json({
      status: SUCCESS,
      message: "User registered successfully",
      data: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        createdAt: newUser.createdAt,
      },
      token,
    });
  } catch (err) {
    console.error("Register error:", err);
    return res.status(500).json({
      status: ERROR,
      message: err.message || "Internal server error",
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: FAIL,
        message: "You must enter email and password",
      });
    }

    const user = users.find((u) => u.email === email);

    if (!user) {
      return res.status(404).json({
        status: FAIL,
        message: "Email not found",
      });
    }

    const isPasswordValid = await comparePass(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        status: FAIL,
        message: "Invalid password",
      });
    }

    const token = generateToken(user.id, user.username, user.email);

    return res.status(200).json({
      status: SUCCESS,
      message: "Login successful",
      data: {
        id: user.id,
        username: user.username,
        email: user.email,
        createdAt: user.createdAt,
      },
      token,
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({
      status: ERROR,
      message: err.message || "Internal server error",
    });
  }
});
