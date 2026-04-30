import { Router } from "express";

import productRouer from "./productRouter.js";

import authRouter from "./authRouter.js";

import routerImage from "./upload.js";
import cartRouter from "./cartRouter.js";

const router = Router();

router.use("/products", productRouer);

router.use("/auth", authRouter);

router.use("/images",routerImage);

router.use("/cart",cartRouter)




export default router;