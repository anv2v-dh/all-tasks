// app.js
import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todoRoutes.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

const app = express();

// gotta allow the vite dev server origin or the browser just blocks
// everything with a cors error, even though postman works totally fine
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to my To-Do App Api");
});

app.use("/api/todo", todoRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
