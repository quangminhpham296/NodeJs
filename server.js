import express from "express";

import router from "./routes";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import connectMongoDB  from "./config/db";
import { seedProducts } from "./config/seeder";
import dotenv from  "dotenv";
dotenv.config();
const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// chạy connect Mongodb
const URL_DB = process.env.URL_DB;
connectMongoDB(URL_DB);


// chạy seeder ( chạy xong một lần nên đóng nó lại ko nó lại chạy lại một dữ liệu mới)
// seedProducts();

app.use("/", router);



// app.get("/", (req, res) => {
//   res.json(products);
// });

export const viteNodeApp = app;
