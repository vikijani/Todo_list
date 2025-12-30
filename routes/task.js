import express from "express";

import TaskController from "../controllers/task.js";

const router = express.Router();

router.get("/tasks", TaskController.getAllTask);

router.get("/tasks/:id", TaskController.getTaskById);

router.post("/tasks", TaskController.addTask);

router.put("/tasks/:id", TaskController.editTask);

router.delete("/tasks/:id", TaskController.deleteTask);

export default router;
