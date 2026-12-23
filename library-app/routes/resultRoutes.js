const express = require("express");
const validateScores = require("../../middlewares/validateScores");
const calculateAverage = require("../calculateAverage");

const router = express.Router();

router.post("/", validateScores, (req, res) => {
  try {
    const average = calculateAverage(req.body.scores);
    res.json({ average });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
