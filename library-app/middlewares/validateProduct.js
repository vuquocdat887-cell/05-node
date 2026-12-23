function validateProduct(req, res, next) {
  const data = req.body;

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return res.status(400).json({
      error: "Invalid product data",
    });
  }

  const { code, name, price, stock } = data;

  if (typeof code !== "string" || !code.trim()) {
    return res.status(400).json({
      error: "Code is required",
    });
  }

  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({
      error: "Name is required",
    });
  }

  if (!Number.isInteger(price) || price <= 0) {
    return res.status(400).json({
      error: "Price must be a positive integer",
    });
  }

  if (!Number.isInteger(stock) || stock < 0) {
    return res.status(400).json({
      error: "Stock must be an integer >= 0",
    });
  }

  req.body = {
    code: code.trim().toUpperCase(),
    name: name.trim(),
    price,
    stock,
  };

  next();
}

module.exports = validateProduct;
