 import jwt from "jsonwebtoken";
import UserModel from "../models/userModel.js";
import dontenv from "dotenv";
dontenv.config();
const SECRET_CODE = process.env.SECRET_CODE;
const authMiddleware = async (req, res, next) => {
try {
      const token = req.headers.authorization?.split(" ")[1];
 console.log({token});
 // Xác thực token
 if(!token){
            return res.status(401).json({message: "Bạn chưa đăng nhập"});
      }
// ktra quyền người dùng
 const decoded = jwt.verify(token, SECRET_CODE);
console.log({decoded});

const user =await UserModel.findById(decoded.id);
if(!user){
      return res.status(404).json({message:"User not found"});
}
if(user.role !== "admin"){
      return res.status(403).json({message:"Bạn không có quyền thực hiện thao tác này ! Chỉ có admin mới được phép"});
}


 next();
} catch (error) {
      return res.status(400).json({
            name: error.name,
            message: error.message,
          });
}
};

export {authMiddleware}