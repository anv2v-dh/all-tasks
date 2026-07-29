// services/todoService.js
import { Todo } from "../models/Todo.js";

export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
    this.statusCode = 400;
  }
}

const validateTitle = (title) => {
  if (!title || typeof title !== "string" || title.trim() === "") {
    throw new ValidationError("Title is required and must be non empty");
  }
};

const validateDeadline = (deadline) => {
  if (!deadline || isNaN(Date.parse(deadline))) {
    throw new ValidationError("Deadline is required and must be a valid date");
  }
};

const validateIsUrgent = (isUrgent) => {
  if (typeof isUrgent !== "boolean") {
    throw new ValidationError("isUrgent is required and must be true or false");
  }
};

// everything is async now since we're actually hitting a database
// instead of just poking an array in memory
export const TodoService = {
  getAllTodos: async () => {
    return await Todo.findAll({ order: [["id", "ASC"]] });
  },

  getTodoById: async (id) => {
    return await Todo.findByPk(id);
  },

  createTodo: async (data) => {
    validateTitle(data.title);
    validateDeadline(data.deadline);
    validateIsUrgent(data.isUrgent);

    const newTodo = await Todo.create({
      title: data.title.trim(),
      deadline: data.deadline,
      isUrgent: data.isUrgent,
    });

    return newTodo;
  },

  updateTodo: async (id, data) => {
    const todo = await Todo.findByPk(id);
    if (!todo) return null;

    if (data.title !== undefined) {
      if (typeof data.title !== "string" || data.title.trim() === "") {
        throw new ValidationError("Title must be a non-empty string");
      }
      todo.title = data.title.trim();
    }

    if (data.deadline !== undefined) {
      if (isNaN(Date.parse(data.deadline))) {
        throw new ValidationError("Deadline must be a valid date");
      }
      todo.deadline = data.deadline;
    }

    if (data.isUrgent !== undefined) {
      if (typeof data.isUrgent !== "boolean") {
        throw new ValidationError("isUrgent must be true or false");
      }
      todo.isUrgent = data.isUrgent;
    }

    // don't forget to actually save it lol, spent 10 min confused why
    // my updates weren't sticking before i remembered this
    await todo.save();
    return todo;
  },

  deleteTodo: async (id) => {
    const todo = await Todo.findByPk(id);
    if (!todo) return null;
    await todo.destroy();
    return todo;
  },
};
