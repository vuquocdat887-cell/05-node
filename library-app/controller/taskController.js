const taskService = require("../services/taskService");

async function getAll(req, res) {
  try {
    const filters = {
      status: req.query.status,
      priority: req.query.priority,
    };

    const tasks = await taskService.getAll(filters);
    res.json(tasks);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      error: error.message,
    });
  }
}

async function getById(req, res) {
  try {
    const task = await taskService.getById(req.params.id);
    res.json(task);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      error: error.message,
    });
  }
}

async function create(req, res) {
  try {
    const { title, priority } = req.body;

    const task = await taskService.create(title, priority);

    res.status(201).json(task);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      error: error.message,
    });
  }
}

async function update(req, res) {
  try {
    const task = await taskService.update(req.params.id, req.body);
    res.json(task);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      error: error.message,
    });
  }
}

async function remove(req, res) {
  try {
    await taskService.remove(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(error.statusCode || 500).json({
      error: error.message,
    });
  }
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
