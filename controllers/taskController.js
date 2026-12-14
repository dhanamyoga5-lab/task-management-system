
const Task = require("../models/taskModel");

// Create a new task
const createTask = async (req, res) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json(task);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get all tasks with filtering, searching and sorting
const getTasks = async (req, res) => {
    try {
        const filter = {};

        // Filter by status
        if (req.query.status) {
            filter.status = req.query.status;
        }

        // Filter by priority
        if (req.query.priority) {
            filter.priority = req.query.priority;
        }

        // Search by title
        if (req.query.search) {
            const safeSearch = req.query.search.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            filter.title = {
                $regex: safeSearch,
                $options: "i"
            };
        }

        // Sorting
        let sortOption = { createdAt: -1 };

        if (req.query.sort === "oldest") {
            sortOption = { createdAt: 1 };
        }

        if (req.query.sort === "dueDate") {
            sortOption = { dueDate: 1 };
        }

        const tasks = await Task.find(filter).sort(sortOption);

        res.status(200).json(tasks);

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong while fetching tasks"
        });
    }
};

// Get a single task by ID
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        res.status(500).json({
            message: "Something went wrong while fetching the task"
        });
    }
};

// Update a task
const updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
};

// Delete a task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
};

// Get task statistics
const getTaskStats = async (req, res) => {
    try {
        const totalTasks = await Task.countDocuments();

        const pendingTasks = await Task.countDocuments({
            status: "Pending"
        });

        const inProgressTasks = await Task.countDocuments({
            status: "In Progress"
        });

        const completedTasks = await Task.countDocuments({
            status: "Completed"
        });

        res.status(200).json({
            totalTasks,
            pendingTasks,
            inProgressTasks,
            completedTasks
        });

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong while fetching statistics"
        });
    }
};

// Export all functions
module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
};
