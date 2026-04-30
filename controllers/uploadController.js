import cloudinary from "../config/cloudinary";

export const uploadImages = async (req, res) => {
  try {
    // Kiểm tra nếu không có file nào được upload
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "Không có ảnh nào được tải lên" });
    }

    // Lấy danh sách đường dẫn ảnh
    const images = req.files.map(file => file.path);

    // Upload từng ảnh lên Cloudinary
    const uploadedImages = await Promise.all(
      images.map(async (image) => {
        const result = await cloudinary.uploader.upload(image);
        return {
          url: result.secure_url,
          publicId: result.public_id,
        };
      })
    );

    return res.status(201).json({ message: "Upload thành công!", images: uploadedImages });
  } catch (error) {
    res.status(500).json({ message: "Lỗi upload ảnh", error: error.message });
  }
};
