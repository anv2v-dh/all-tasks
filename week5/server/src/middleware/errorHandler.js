// middleware/errorHandler.js
export const notFoundHandler = (req, res) => {
  res.status(404).json({ error: "Route not found" });
};

// keeping this generic on purpose, don't want to leak stack traces
// to whoever is calling the api
export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
};
