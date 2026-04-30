import Cart from "../models/cartModel";
import Product from "../models/productModel";
import mongoose from 'mongoose';

// Lấy thông tin giỏ hàng
export const getCart = async (req, res) => {
  const { userId } = req.query;
  try {
    const cart = await Cart.findOne({ userId })
      .populate('items.productId')
      .populate('userId', 'name email');
    
    if (!cart) {
      return res.status(404).json({ message: "Không tìm thấy giỏ hàng" });
    }
    
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Thêm sản phẩm vào giỏ hàng
export const addToCart = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  try {
    // Kiểm tra sản phẩm tồn tại
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Sản phẩm không tồn tại" });
    }

    // Tìm giỏ hàng của người dùng
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      // Tạo giỏ hàng mới nếu chưa có
      cart = new Cart({
        userId,
        items: [{
          productId,
          quantity,
          price: product.price
        }]
      });
    } else {
      // Kiểm tra sản phẩm đã có trong giỏ hàng chưa
      const existingItem = cart.items.find(
        item => item.productId.toString() === productId
      );

      if (existingItem) {
        // Cập nhật số lượng nếu sản phẩm đã có
        existingItem.quantity += quantity;
      } else {
        // Thêm sản phẩm mới vào giỏ hàng
        cart.items.push({
          productId,
          quantity,
          price: product.price
        });
      }
    }

    await cart.save();
    const updatedCart = await Cart.findById(cart._id)
      .populate('items.productId')
      .populate('userId', 'name email');

    res.status(200).json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cập nhật số lượng sản phẩm trong giỏ hàng
export const updateCart = async (req, res) => {
  const { userId } = req.params;
  const { productId, quantity } = req.body;

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: "Không tìm thấy giỏ hàng" });
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: "Sản phẩm không có trong giỏ hàng" });
    }

    if (quantity <= 0) {
      // Xóa sản phẩm nếu số lượng <= 0
      cart.items.splice(itemIndex, 1);
    } else {
      // Cập nhật số lượng
      cart.items[itemIndex].quantity = quantity;
    }

    await cart.save();
    const updatedCart = await Cart.findById(cart._id)
      .populate('items.productId')
      .populate('userId', 'name email');

    res.status(200).json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Xóa sản phẩm khỏi giỏ hàng
export const deleteCartItem = async (req, res) => {
  const { userId, productId } = req.params;

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: "Không tìm thấy giỏ hàng" });
    }

    cart.items = cart.items.filter(
      item => item.productId.toString() !== productId
    );

    await cart.save();
    const updatedCart = await Cart.findById(cart._id)
      .populate('items.productId')
      .populate('userId', 'name email');

    res.status(200).json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Xóa toàn bộ giỏ hàng
export const clearCart = async (req, res) => {
  const { userId } = req.params;

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: "Không tìm thấy giỏ hàng" });
    }

    cart.items = [];
    await cart.save();

    res.status(200).json({ message: "Đã xóa toàn bộ giỏ hàng" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
