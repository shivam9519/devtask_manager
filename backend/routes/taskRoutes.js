const express = require("express");

const router = express.Router();

// Temporary database
let tasks = [];

// CREATE TASK
router.post("/", (req, res) => {
    const { title } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: "Task title is required"
        });
    }

    const newTask = {
        id: Date.now().toString(),
        title: title.trim(),
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json({
        success: true,
        message: "Task created successfully",
        task: newTask
    });
});

// GET ALL TASKS
router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        tasks
    });
});


// UPDATE TASK
router.put("/:id", (req, res) => {
    const { id } = req.params;
    const { title, completed } = req.body;

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    if (title !== undefined) {
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Title cannot be empty"
            });
        }

        task.title = title.trim();
    }

    if (completed !== undefined) {
        if (typeof completed !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "Completed must be a boolean"
            });
        }

        task.completed = completed;
    }

    res.status(200).json({
        success: true,
        message: "Task updated successfully",
        task
    });
});



// DELETE TASK
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    const taskExists = tasks.some(task => task.id === id);

    if (!taskExists) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    tasks = tasks.filter(task => task.id !== id);

    res.status(200).json({
        success: true,
        message: "Task deleted successfully"
    });
});


module.exports = router;