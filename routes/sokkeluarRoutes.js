import express from "express";
import {
  GetstokKeluar,
  Poststokkeluar,
} from "../controllers/stokkeluarControllers.js";

export const StokKeluarRouter = express.Router();

StokKeluarRouter.get("/stokkeluar", GetstokKeluar);
StokKeluarRouter.post("/stokkeluar", Poststokkeluar);
