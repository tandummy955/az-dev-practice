import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "hh",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "az-booking",
  });
});

export default app;