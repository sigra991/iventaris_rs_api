import express from "express";
import {
  getBarang,
  postBarang,
  updateBarang,
} from "../controllers/barangControllers.js";

export const routerBarang = express.Router();

routerBarang.get("/barang", getBarang);
routerBarang.post("/barang", postBarang);
routerBarang.put("/barang/:id", updateBarang);
