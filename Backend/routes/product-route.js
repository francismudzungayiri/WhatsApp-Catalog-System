import {
  createProduct,
  getProducts,
  getProductByID,
  updateProduct,
  deleteProduct,
} from "../controllers/product-controllers.js";
import { Router } from "express";

const router = Router();

router.post("/products", createProduct);
router.get("/products", getProducts);
router.get("/products/:id", getProductByID);
router.patch("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

export default router;
