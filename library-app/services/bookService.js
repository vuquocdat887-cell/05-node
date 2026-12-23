const { v4: uuidv4 } = require("uuid");
const books = [];

function list() {
  return [...books];
}
function find(id) {
  return books.find((book) => book.id === id);
}
function create(title) {
  const book = { id: uuidv4(), title };
  books.push(book);
  return book;
}
function remove(id) {
  const index = books.findIndex((book) => book.id === id);
  if (index === -1) return false;
  books.splice(index, 1);
  return true;
}

function update(id, title) {
  const book = find(id);
  if (book) book.title = title;
  return book;
}

module.exports = { list, find, create, update, remove };

