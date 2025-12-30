import Task from "../models/task.js";
import DB from "../models/db.js";

export default class PostController {
    static addTask(req, res) {
        if (req.body.title) {
            const title = req.body.title;
            const completed = req.body.completed ? true : false;
            try {
                const task = new Task(title, completed);
                task.save();
                res.redirect("/");
            } catch (e) {
                res.status(400).send(`<h1>${e.message}</h1>`)
            }
        } else {
            res.status(400).send("<h1>Invalid Request</h1>");
        }
    }

    static toggleTask(req, res) {
        if (req.body.id) {
            try {
                const task = Task.getTaskById(req.body.id);
                if (task) {
                    task.completed = !task.completed;
                    task.save();
                    res.status(200).json(true);
                } else {
                    res.status(404).json("This task not found!");
                }

            } catch (e) {
                res.status(400).json("This task not valid.");
            }
        } else {
            res.status(400).json("Invalid Request.");
        }
    }

    static editTask(req, res) {
        const title = req.body.title;
        const id = req.body.id;
        if (id && title) {

            const task = Task.getTaskById(id);
            if (task) {
                try {
                    task.title = title;
                    task.save();
                    res.status(200).json(true);
                } catch (e) {
                    res.status(404).json(e.message);
                }
            } else {
                res.status(400).json("This task not valid.");
            }
        } else {
            res.status(400).json("Invalid Request.");
        }
    }

    static deleteTask(req, res) {
        if (req.body.id) {
            try {
                if (DB.deleteTask(req.body.id)) {
                    res.status(200).json(true);
                } else {
                    res.status(404).json("Task not found.");
                }
            } catch (e) {
                res.status(500).json("Server error.");
            }
        } else {
            res.status(400).json("Invalid Request.");
        }
    }
}