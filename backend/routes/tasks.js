const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const dataFile = path.join(__dirname, '../data/tasks.json');

const generateId = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString());

// Ensure data directory and file exist
if (!fs.existsSync(path.dirname(dataFile))) {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
}
if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify([]));
}

// Helper functions to read/write JSON safely
const readTasks = () => {
  const data = fs.readFileSync(dataFile, 'utf8');
  return JSON.parse(data);
};

const writeTasks = (tasks) => {
  fs.writeFileSync(dataFile, JSON.stringify(tasks, null, 2));
};

// Get all tasks
router.get('/', (req, res) => {
  try {
    const tasks = readTasks();
    // Sort logic like Mongoose { createdAt: -1 } (newest first)
    tasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new task
router.post('/', (req, res) => {
  try {
    if (!req.body.title) return res.status(400).json({ message: 'Title is required' });

    const tasks = readTasks();
    const newTask = {
      _id: generateId(), // Maintain _id so frontend components don't break
      title: req.body.title,
      description: req.body.description || '',
      status: req.body.status || 'Todo',
      createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    writeTasks(tasks);
    res.status(201).json(newTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update a task
router.put('/:id', (req, res) => {
  try {
    const tasks = readTasks();
    const taskIndex = tasks.findIndex(t => t._id === req.params.id);
    if (taskIndex === -1) return res.status(404).json({ message: 'Task not found' });
    
    // Update fields while retaining the _id and createdAt
    const updatedTask = { ...tasks[taskIndex], ...req.body, _id: tasks[taskIndex]._id, createdAt: tasks[taskIndex].createdAt };
    tasks[taskIndex] = updatedTask;
    writeTasks(tasks);
    
    res.json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a task
router.delete('/:id', (req, res) => {
  try {
    let tasks = readTasks();
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t._id !== req.params.id);
    
    if (tasks.length === initialLength) return res.status(404).json({ message: 'Task not found' });
    
    writeTasks(tasks);
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
