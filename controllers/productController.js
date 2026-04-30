import e from "express";

import Product from "../models/productModel";
import { productSchema, updateSchema } from "../validation/products";

  async function getAllProducts(req, res) {

      try {
            const productList = await Product.find();
            res.json(productList);
      } catch (error) {
            res.status(500).json({ message: error.message });
      }
}


  async function geProdudtById(req, res) {
      const { id } = req.params;
      const product = await Product.findById(id);
      if (!product) {
            res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
 
}

 async function createProduct(req, res) {
try{
      const {name,price,images } = req.body;
      // if(!name || !price){
      //       return res.status(400).json({message:"Vui lòng điền đầy đủ tên và giá"});
      // }
      const{error}=productSchema.validate(req.body,{abortEarly:false});
      if(error){
            const errors =error.details.map((error)=>error.message);
            return res.status(400).json({message:error.message});
      }

      const productCreated = await Product.create(req.body);
      res.status(201).json(productCreated);
      } catch(error){
            res.status(500).json({message:error.message});
      }
}

async function updateProduct(req, res) {
      try {
        // Validate dữ liệu trước khi cập nhật
        const { error } = updateSchema.validate(req.body, { abortEarly: false });
        if (error) {
          const errors = error.details.map((err) => `- ${err.message}`).join("\n");
          return res.status(400).json({ message: error });
        }
    
        const { id } = req.params;
        const product = await Product.findByIdAndUpdate(id, req.body, { new: true });
    
        if (!product) {
          return res.status(404).json({ message: "Product Not Found" });
        }
    
        res.json(product);
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    }
    

 async function deleteProduct(req, res) {
     try {
      const { id } = req.params;
      const product = await Product.findByIdAndDelete(id);
      if(!product){
            return res .status(404).json({message:"Product Not Found"});
      }
      res.json({message:"Xóa sản phẩm thành công"});
     } catch (error) {
      res.status(500).json({message:error.message});
     }

}

export { getAllProducts, geProdudtById, createProduct, updateProduct, deleteProduct };
