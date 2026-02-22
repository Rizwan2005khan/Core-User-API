import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/mongodb.js"
import path from "path"
import userRouter from "./routes/user.routes.js";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "url";

dotenv.config({ path: path.resolve("./backend/.env")});

const app = express();
const PORT = process.env.PORT
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

connectDB()

app.use(express.json())
app.use(cookieParser());


app.use("/api/user", userRouter)


app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.listen(PORT, () => {
  console.log(`🚀 Server started on port: ${PORT}`);
});