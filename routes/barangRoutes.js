import express from "express";
import {
  deleteBarang,
  Getbarang,
  postBarang,
  updateBarang,
} from "../controllers/barangControllers.js";

export const routerBarang = express.Router();

routerBarang.get("/barang", Getbarang);
routerBarang.post("/barang", postBarang);
routerBarang.put("/barang/:id", updateBarang);
routerBarang.delete("/barang/:id", deleteBarang);
