// database.js
// setting this up with sqlite instead of postgres/mysql just so it runs
// without having to install and configure a whole separate db server.
// sequelize doesn't really care what dialect it's talking to under the hood
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

export const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: process.env.DB_STORAGE || "./data/todo.sqlite",
  logging: false, // set to console.log if you want to see the raw SQL it runs
});
