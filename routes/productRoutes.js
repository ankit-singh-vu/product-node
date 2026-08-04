let express = require("express")
let router = express.Router()
let productController = require("../controllers/productController");

router.get("/", productController.getAll);
router.get("/:id", productController.getOne);
router.delete("/:id", productController.deleteOne);
router.post("/", productController.create);
router.put("/:id", productController.updateOne);
module.exports= router;