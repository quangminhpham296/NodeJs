import { Router } from "express";
import { uploadImages } from "../controllers/uploadController";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";
import cloudinary from "../config/cloudinary";

const routerImage = Router();

const storage = new CloudinaryStorage({
      cloudinary: cloudinary,
      params: {
        folder: 'ASM_NodeJS', // Thư mục lưu ảnh trên Cloudinary
        allowed_formats: ['jpg', 'png', 'jpeg'],
      },
})
;
const upload = multer({ storage });

routerImage.post("/upload",upload.array("images",20),uploadImages);

export default routerImage;