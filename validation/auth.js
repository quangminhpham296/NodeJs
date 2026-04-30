import Joi from "joi";

const resgisterSchema = Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().min(6).required(),
      name: Joi.string().optional().required(),
      role: Joi.string().valid("user", "admin").default("user"),
      });
 const loginSchema = Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().min(6).required(),
      });
export { resgisterSchema, loginSchema };