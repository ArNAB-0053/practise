import express from 'express'
import { createTodo, getAllTodos, updateToto } from '../controllers/todo.controller.js'

const router = express.Router()

router.post("/", createTodo)
router.get("/all-todos", getAllTodos)
router.put(":id", updateToto)

export default router