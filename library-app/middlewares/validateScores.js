function validateScores(req, res, next) {
  const scores = req.body?.scores;

  if (!Array.isArray(scores)) {
    return res.status(400).json({ error: "scores phải là mảng" });
  }

  next();
}

module.exports = validateScores;
