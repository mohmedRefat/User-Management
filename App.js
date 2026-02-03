import express from "express";

import "dotenv/config";

const App = express();

App.get("/api/health", (req, res) => {
  res.json({
    message: "hello",
  });
});

App.listen(`${process.env.PORT}`, () => {
  console.log(`the server is running on port ${process.env.PORT}`);
});
