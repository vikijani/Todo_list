import Task from "../models/task.js";
import DB from "../models/db.js";


export default class TaskController {

    static getAllTask(req, res) {
        try {
            const tasks = Task.getAllTasks();
            res.json({
                success: true,
                body: tasks,
                message: "Get all task"
            });
        } catch (e) {
            res.status(500).json("Internal server error.")
        }
    }

    static getTaskById(req, res) {
        try {
            const task = Task.getTaskById(req.params.id);
            if (task) {
                res.status(200).json({
                    success: true,
                    body: task,
                    message: "task fetched successfully."
                })
            } else {
                res.status(404).json({
                    success: false,
                    body: null,
                    message: "This task not found."
                })
            }
        } catch (e) {
            res.status(500).json({
                success: false,
                body: null,
                message: "Internal server error."
            });
        }
    }

    static addTask(req, res) {
        if (req.body.title) {
            const title = req.body.title;
            const completed = req.body.completed ? true : false;

            if (title.length < 3) {
                return res.status(400).json({
                    success: false,
                    body: null,
                    message: "Title must contains 3 characters or more."
                })
            }

            if (Task.getTaskByTitle(title)) {
                return res.status(409).json({
                    success: false,
                    body: null,
                    message: "A task already exists with this title."
                })
            }

            try {
                const task = new Task(title, completed);
                task.save();
                res.json({
                    success: true,
                    body: task,
                    message: "Task created."
                });
            } catch (e) {
                res.status(500).json({
                    success: false,
                    body: null,
                    message: "Internal server error."
                })
            }
        } else {
            res.status(400).send("<h1>Invalid Request</h1>");
        }
    }

    static editTask(req, res) {
        if (req.body.title && req.body.completed !== null) {
            const title = req.body.title;
            const completed = req.body.completed;

            if (title.length < 3) {
                return res.status(400).json({
                    success: false,
                    body: null,
                    message: "Title must contains 3 character or more."
                });
            }

            let task = Task.getTaskByTitle(title);
            if (task & task.id != req.params.id) {
                return res.status(409).json({
                    success: false,
                    body: null,
                    message: "A taskl alredy exist."
                });
            }

            task = Task.getTaskById(req.params.id);
            if (task) {
                try {
                    task.title = title;
                    task.completed = completed;
                    task.save();
                    res.json({
                        success: true,
                        body: null,
                        message: "Task updated."
                    })
                } catch (e) {
                    res.status(500).json({
                        success: false,
                        body: null,
                        message: "Internal server error."
                    })
                }
            } else {
                res.status(404).json({
                    success: true,
                    body: null,
                    message: "This task not found."
                })
            }


        } else {
            res.status(400).json({
                success: false,
                body: null,
                message: "maghadir lazem ersal nashode."
            })
        }
    }

    static deleteTask(req, res) {
        try {
            if (DB.deleteTask(req.params.id)) {
                res.json({
                    success: true,
                    body: null,
                    message: "Task deleted."
                })
            } else {
                res.status(404).json({
                    success: false,
                    body: null,
                    message: "Task not found."
                });
            }
        } catch {
            res.status(500).json({
                success: false,
                body: null,
                message: "Internal server error."
            })
        }
    }
}