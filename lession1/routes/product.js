import express from "express";
import { ProductController } from "../Controller/ProductController.js";
const router = express.Router();

router.get("/product", ProductController.getProduct);
router.get("/product/:id", ProductController.getDetailProduct);
router.delete("/product/:id", ProductController.deleteProduct);
router.post("/product", ProductController.createProduct);
router.put("/product/:id", ProductController.updateProduct);

router.put("/product/:id", (req, res) => {
  res.send("Product Update Page");
});

router.delete("/product/:id", (req, res) => {
  res.send("Delete Product");
});

export const ProductRouter = router;
