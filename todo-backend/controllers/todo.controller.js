import { Todo } from "../models/todo.model.js";

export const createTodo = async (req, res) => {
  try {
    const todo = await Todo.create(req.body);
    res.status(200).json(todo);
  } catch (error) {
    res.status(500).json({ error: error });
  }
};

export const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find();
    if (!todos) {
      res.status(200).json({ message: "No meesage there" });
    }
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
};

export const updateToto = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.status(200).json(todo);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
};
