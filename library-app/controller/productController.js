const productService = require("../services/productService");

async function getAll(req, res) {
  try {
    const { q, inStock } = req.query;

    if (q !== undefined && typeof q !== "string") {
      return res.status(400).json({ error: "q must be a string" });
    }

    if (inStock !== undefined && inStock !== "true" && inStock !== "false") {
      return res.status(400).json({
        error: "inStock must be true or false",
      });
    }

    const products = await productService.getAll({
      q,
      inStock: inStock === "true",
    });

    res.json(products);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      error: error.message,
    });
  }
}

async function getById(req, res) {
  try {
    const product = await productService.getById(req.params.id);
    res.json(product);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      error: error.message,
    });
  }
}

async function create(req, res) {
  try {
    const product = await productService.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      error: error.message,
    });
  }
}

async function update(req, res) {
  try {
    const product = await productService.update(req.params.id, req.body);
    res.json(product);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      error: error.message,
    });
  }
}

async function remove(req, res) {
  try {
    await productService.remove(req.params.id);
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
