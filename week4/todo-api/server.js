import express from "express";
import todoRoutes from "./routes/todoRoutes.js";
import { requestLogger } from "./middleware/logger.js";

const app = express();
const PORT = 3000;

// logger goes first so it catches literally every request, even ones that 404
app.use(requestLogger);

// without this req.body is undefined, took me a min to remember that lol
app.use(express.json());

app.use("/api/todos", todoRoutes);

// catch all for routes that dont exist
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
