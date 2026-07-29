// models/Todo.js
import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

// this replaces the old in-memory todoList array from before, sequelize
// handles the id for us now so we don't need our own id generator anymore
export const Todo = sequelize.define("Todo", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  deadline: {
    // DATEONLY so it just stores YYYY-MM-DD, not a whole timestamp
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  isUrgent: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
});
