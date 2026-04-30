import UserModel from "../models/userModel";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { loginSchema, resgisterSchema } from "../validation/auth";

async function register(req, res) {
      try {
            // lấy dữ liệu từ req.body
            const { name, email, password,role } = req.body;
            const{error}=resgisterSchema.validate(req.body,{abortEarly:false});
            if(error){
                  const errors=error.details.map((error)=>error.message);
                  return res.status(400).json({message:error.message});
            }
                
           
            // kiểm tra email
            const userExist = await UserModel.findOne({ email });
            if (userExist) {
                  return res.status(400).json({ message: "Email đã tồn tại" });
            }

            // mã hóa mật khẩu
            const hashedPassword = await bcrypt.hash(password, 10);
            console.log(hashedPassword)
            // tạo user
            const newUser = {
                  name,
                  email,
                  role,
                  password: hashedPassword
            };

            const userCreated = await UserModel.create(newUser);
            // loại bỏ passowrd khi trả về
            res.json({ ...userCreated.toObject(), password: undefined });
      } catch (error) {
            res.status(500).json({ message: error.message });
      }
}

async function login(req, res) {
      try {
            // lấy dữ liệu từ req.body
            const { email, password } = req.body;
            // kiếm tra dữ liệu
            const{error}=loginSchema.validate(req.body,{abortEarly:false});
            if(error){
                  const errors=error.details.map((error)=>error.message);
                  return res.status(400).json({message:error.message});
            }
            // kiểm tra email
            const userExist = await UserModel.findOne({ email });
            if (!userExist) {
                  return res.status(401).json({ message: "Email không tồn tại" });
            }
            // kiểm tra mật khẩu
            const isMatch = await bcrypt.compare(password, userExist.password);
            if (!isMatch) {
                  return res.status(401).json({ message: "Mật khẩu không đúng" });
            }

            //Tạo token JWT
            const token = jwt.sign({ id: userExist._id }, "QuangMP", { expiresIn: "42d" });
            console.log(token);
            // loại bỏ passowrd khi trả về
            // res.json({ message: "Đăng nhập thành công" });
            res.json({ ...userExist.toObject(), password: undefined ,token});


      } catch (error) {
            res.status(500).json({ message: error.message });
      }

}

export { register, login }