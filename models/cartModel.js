import { string } from "joi";
import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
      userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
      },
      items: [{
            productId: {
                  type: mongoose.Schema.Types.ObjectId,
                  ref: 'Product',
                  required: true
            },

            name: {
                  type: String,
                  required: true,
                  
            },
            quantity: {
                  type: Number,
                  required: true,
                  min: 1
            },
            price: {
                  type: Number,
                  required: true
            }
      }],
      totalAmount: {
            type: Number,
            default: 0
      },
      status: {
            type: String,
            enum: ['active', 'pending', 'completed'],
            default: 'active'
      },
      createdAt: {
            type: Date,
            default: Date.now
      },
      updatedAt: {
            type: Date,
            default: Date.now
      }
});

// Middleware để tự động cập nhật updatedAt
cartSchema.pre('save', function(next) {
      this.updatedAt = Date.now();
      next();
});

// Middleware để tính tổng tiền trước khi lưu
cartSchema.pre('save', function(next) {
      this.totalAmount = this.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
      }, 0);
      next();
});

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;
