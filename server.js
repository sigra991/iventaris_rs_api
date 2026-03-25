import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import { routerUser } from "./routes/userRoute.js";

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
dotenv.config();

// rute
app.use("/api/v1", routerUser);

app.listen(process.env.PORT, () => {
  console.log(`server running port ${process.env.PORT}`);
});
