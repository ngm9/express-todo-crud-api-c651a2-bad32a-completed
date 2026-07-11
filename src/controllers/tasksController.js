const tasksService = require('../services/tasksService');

exports.getAllTasksAsync = async (req, res, next) => {
  try {
    const tasks = await tasksService.getAllTasks();
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

exports.getTaskByIdAsync = async (req, res, next) => {
  try {
    const task = await tasksService.getTaskById(Number(req.params.id));
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.createTaskAsync = async (req, res, next) => {
  try {
    const { description, completed } = req.body;
    const newTask = await tasksService.addTask({ description, completed });
    res.status(201).json(newTask);
  } catch (err) {
    next(err);
  }
};

