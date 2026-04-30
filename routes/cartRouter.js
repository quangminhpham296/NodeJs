import { Router } from "express";
import { 
  getCart, 
  addToCart, 
  updateCart, 
  deleteCartItem, 
  clearCart 
} from "../controllers/cartController";

const cartRouter = Router();

// Lấy thông tin giỏ hàng
cartRouter.get('/', getCart);

// Thêm sản phẩm vào giỏ hàng
cartRouter.post('/add', addToCart);

// Cập nhật số lượng sản phẩm
cartRouter.put('/update/:userId', updateCart);

// Xóa một sản phẩm khỏi giỏ hàng
cartRouter.delete('/item/:userId/:productId', deleteCartItem);

// Xóa toàn bộ giỏ hàng
cartRouter.delete('/clear/:userId', clearCart);

export default cartRouter;