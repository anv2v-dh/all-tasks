// controllers/todoController.js
import { TodoService, ValidationError } from "../services/todoService.js";

export const getAllTodos = async (req, res, next) => {
  try {
    const todos = await TodoService.getAllTodos();
    res.status(200).json(todos);
  } catch (err) {
    next(err);
  }
};

export const getTodoById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const todo = await TodoService.getTodoById(id);

    if (!todo) {
      return res.status(404).json({ error: "Todo item not found" });
    }

    res.status(200).json(todo);
  } catch (err) {
    next(err);
  }
};

export const createTodo = async (req, res, next) => {
  try {
    const newTodo = await TodoService.createTodo(req.body);
    res.status(201).json(newTodo);
  } catch (err) {
    if (err instanceof ValidationError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    next(err);
  }
};

export const updateTodo = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const updated = await TodoService.updateTodo(id, req.body);

    if (!updated) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.status(200).json(updated);
  } catch (err) {
    if (err instanceof ValidationError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    next(err);
  }
};

export const deleteTodo = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const deleted = await TodoService.deleteTodo(id);

    if (!deleted) {
      return res.status(404).json({ error: "Todo item not found" });
    }

    res.status(200).json({ message: "Todo deleted", todo: deleted });
  } catch (err) {
    next(err);
  }
};
