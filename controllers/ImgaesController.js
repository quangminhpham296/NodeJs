import { Route } from "express";

import couldinary from "../config/cloudinary";
import Product from "../models/productModel";
import multer from "multer";
const storage = multer.memoryStorage();

const upload = multer({ storage: storage }).single("image");

export const uploadImage = async (req, res) => {
      upload(req, res, async (err) => {
          if (err) return res.status(500).json({ error: err.message });
  
          try {
              const result = await couldinary.uploader.upload_stream(
                  { folder: "ASM_NodeJS" },
                  async (error, result) => {
                      if (error) return res.status(500).json({ error: error.message });
  
                      const newImage = new Product({ imageUrl: result.secure_url });
                      await newImage.save();
  
                      res.json({ message: "Upload thành công!", imageUrl: result.secure_url });
                  }
              ).end(req.file.buffer);
          } catch (error) {
              res.status(500).json({ error: error.message });
          }
      });
  };
  
  // Lấy danh sách ảnh từ MongoDB
  export const getImages = async (req, res) => {
      try {
          const images = await Product.find();
          res.json(images);
      } catch (error) {
          res.status(500).json({ error: error.message });
      }
  };