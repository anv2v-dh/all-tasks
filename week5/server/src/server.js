// server.js
import app from "./app.js";
import { config } from "./config/index.js";
import { sequelize } from "./config/database.js";

async function start() {
  try {
    await sequelize.authenticate();
    console.log("db connection is good");
  } catch (err) {
    // not exiting the process here, figured it's better to at least let
    // the server boot so i can see the error instead of it just dying
    console.error("could not connect to the db:", err.message);
  }

  app.listen(config.port, () => {
    console.log(`App is listening on http://localhost:${config.port}`);
  });
}

start();
