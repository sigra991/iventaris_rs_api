import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import { routerUser } from "./routes/userRoute.js";
import { routerSupplier } from "./routes/supplierRoute.js";
import { routerKategori } from "./routes/kategoriRoutes.js";
import { routerBarang } from "./routes/barangRoutes.js";
import { routerStokmasuk } from "./routes/stokmasukRoutes.js";
import { StokKeluarRouter } from "./routes/sokkeluarRoutes.js";
import { RuanganRouter } from "./routes/ruanganRoutes.js";

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
dotenv.config();

// rute
app.use("/api/v1", routerUser);
app.use("/api/v1", routerBarang);
app.use("/api/v1", routerSupplier);
app.use("/api/v1", routerKategori);
app.use("/api/v1", routerStokmasuk);
app.use("/api/v1", StokKeluarRouter);
app.use("/api/v1", RuanganRouter);

app.listen(process.env.PORT, () => {
  console.log(`server running port ${process.env.PORT}`);
});
