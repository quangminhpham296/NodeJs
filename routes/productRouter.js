import  { Router } from "express";

import { getAllProducts, geProdudtById, createProduct, updateProduct, deleteProduct } from "../controllers/productController";
import { authMiddleware } from "../middlewaers/auth";
const productRouer = Router();
productRouer.get("/",getAllProducts);

productRouer.get("/:id",geProdudtById);
 
productRouer.post("/",authMiddleware,createProduct);

productRouer.put("/:id",authMiddleware,updateProduct);

productRouer.delete("/:id",authMiddleware,deleteProduct);

export default productRouer;


