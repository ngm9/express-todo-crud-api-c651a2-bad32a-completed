const express = require('express');
const logger = require('./middleware/logger');
const tasksRouter = require('./routes/tasks');

const app = express();

app.use(express.json());
app.use(logger);
app.use('/tasks', tasksRouter);

// Error handling for unknown routes
app.use((req, res, next) => {
  res.status(404).json({ error: 'Resource not found' });
});

// Basic error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Internal Server Error' });
});

module.exports = app;