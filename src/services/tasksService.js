// In-memory task storage
let tasks = [
  { id: 1, description: 'Buy groceries', completed: false },
  { id: 2, description: 'Review Express middleware', completed: false },
  { id: 3, description: 'Call Alice', completed: true }
];
let nextId = 4;

exports.getAllTasks = async () => {
  return tasks;
};

exports.getTaskById = async (id) => {
  return tasks.find(task => task.id === id);
};

exports.addTask = async ({ description, completed }) => {
  const task = { id: nextId++, description, completed: Boolean(completed) };
  tasks.push(task);
  return task;
};

