const products = [
  {
    id: 1,
    code: "SP01",
    name: "Sổ tay",
    price: 25000,
    stock: 10,
  },
  {
    id: 2,
    code: "SP02",
    name: "Bút bi",
    price: 5000,
    stock: 0,
  },
];

let nextId = 3;

function createError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function getAll(filters = {}) {
  let result = products;

  if (filters.q) {
    const keyword = filters.q.toLowerCase();

    result = result.filter((product) =>
      product.name.toLowerCase().includes(keyword),
    );
  }

  if (filters.inStock === true) {
    result = result.filter((product) => product.stock > 0);
  }

  return result;
}

function getById(id) {
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    throw createError(404, "Product not found");
  }

  return product;
}

function checkDuplicateCode(code, excludeId) {
  const duplicate = products.some(
    (product) => product.code === code && product.id !== excludeId,
  );

  if (duplicate) {
    throw createError(409, "Product code already exists");
  }
}

function create(data) {
  checkDuplicateCode(data.code);

  const product = {
    id: nextId++,
    ...data,
  };

  products.push(product);

  return product;
}

function update(id, data) {
  const product = getById(id);

  checkDuplicateCode(data.code, product.id);

  Object.assign(product, data);

  return product;
}

function remove(id) {
  getById(id);

  const index = products.findIndex((product) => product.id === Number(id));

  products.splice(index, 1);
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
