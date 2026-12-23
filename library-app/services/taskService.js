const tasks = [];
let nextId = 1;

const priorities = ["low", "medium", "high"];
const statuses = ["todo", "doing", "done"];

function create(title, priority) {
  if (typeof title !== "string" || !title.trim()) {
    throw createError(400, "Title is required");
  }

  if (!priorities.includes(priority)) {
    throw createError(400, "Priority must be low, medium or high");
  }

  const task = {
    id: nextId++,
    title: title.trim(),
    priority,
    status: "todo",
  };

  tasks.push(task);
  return task;
}

function getAll(filters = {}) {
  return tasks.filter((task) => {
    const matchStatus = !filters.status || task.status === filters.status;

    const matchPriority =
      !filters.priority || task.priority === filters.priority;

    return matchStatus && matchPriority;
  });
}

function getById(id) {
  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    throw createError(404, "Task not found");
  }

  return task;
}

function update(id, data) {
  const task = getById(id);

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw createError(400, "Invalid request body");
  }

  const allowedFields = ["title", "priority", "status"];
  const fields = Object.keys(data);

  if (fields.length === 0) {
    throw createError(400, "At least one field is required");
  }

  if (fields.some((field) => !allowedFields.includes(field))) {
    throw createError(400, "Only title, priority and status are allowed");
  }

  if (
    Object.hasOwn(data, "title") &&
    (typeof data.title !== "string" || !data.title.trim())
  ) {
    throw createError(400, "Title must not be empty");
  }

  if (Object.hasOwn(data, "priority") && !priorities.includes(data.priority)) {
    throw createError(400, "Invalid priority");
  }

  if (Object.hasOwn(data, "status") && !statuses.includes(data.status)) {
    throw createError(400, "Invalid status");
  }

  if (Object.hasOwn(data, "status")) {
    const currentStatus = task.status;
    const newStatus = data.status;

    const allowedTransitions = {
      todo: ["todo", "doing"],
      doing: ["doing", "todo", "done"],
      done: ["done"],
    };

    if (!allowedTransitions[currentStatus].includes(newStatus)) {
      throw createError(409, "Invalid status transition");
    }
  }

  if (Object.hasOwn(data, "title")) {
    task.title = data.title.trim();
  }

  if (Object.hasOwn(data, "priority")) {
    task.priority = data.priority;
  }

  if (Object.hasOwn(data, "status")) {
    task.status = data.status;
  }

  return task;
}

function remove(id) {
  const task = getById(id);

  if (task.status === "doing") {
    throw createError(409, "Cannot delete a task that is doing");
  }

  const index = tasks.findIndex((item) => item.id === Number(id));

  tasks.splice(index, 1);
}

function createError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

module.exports = {
  create,
  getAll,
  getById,
  update,
  remove,
};
