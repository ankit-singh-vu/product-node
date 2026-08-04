let express = require("express")
let router = express.Router()
let userController = require("../controllers/userController");

router.get("/", userController.getAll);
router.get("/:id", userController.getOne);
router.delete("/:id", userController.deleteOne);
router.post("/", userController.create);
router.put("/:id", userController.updateOne);
module.exports= router;