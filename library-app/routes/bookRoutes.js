const router = require("express").Router();
const controller = require("../controllers/bookController");
const validateBook = require("../middlewares/validateBook");

router.get("/", controller.list);
router.get("/:id", controller.find);
router.post("/", validateBook, controller.create);
router.put("/:id", validateBook, controller.update);
router.delete("/:id", controller.remove);

module.exports = router;
