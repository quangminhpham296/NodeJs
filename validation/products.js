import Joi from "joi";

const productSchema = Joi.object({
      name: Joi.string().optional().required(),
      price: Joi.number().greater(0).required(),
      images: Joi.string().optional().required(),
      });
 const updateSchema = Joi.object({
      name: Joi.string().optional().required(),
      price: Joi.number().greater(0).required(),
      images: Joi.string().optional().required(),
      }).unknown(true);// cho phép các trường khác không cần khai báo


export {productSchema,updateSchema};
