//todoroute:-

import express from "express"
import { createTodo, deleteTodo, getAllTodo, getbyId, todoUpdate } from "../controllers/todoController.js"

const todoRoute = express.Router()

todoRoute.post("/create", createTodo)
todoRoute.get("/getAll", getAllTodo)
todoRoute.delete("/delete/:id", deleteTodo)
todoRoute.get("/getById/:id", getbyId)
todoRoute.put("/update/:id", todoUpdate)

export default todoRoute

    