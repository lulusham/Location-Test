import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// TODO: register auth and ticket routes here
// app.use("/api/auth", authRoutes);
// app.use("/api/tickets", ticketRoutes);

export default app;
