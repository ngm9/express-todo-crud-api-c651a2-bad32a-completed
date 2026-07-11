const express = require('express');
const tasksController = require('../controllers/tasksController');
const validateTask = require('../middleware/validateTask');

const router = express.Router();

router.get('/', tasksController.getAllTasksAsync);
router.get('/:id', tasksController.getTaskByIdAsync);
router.post('/', validateTask, tasksController.createTaskAsync);

module.exports = router;