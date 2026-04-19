import express from "express";
import {
<<<<<<< HEAD
  getBarang,
=======
  deleteBarang,
  Getbarang,
>>>>>>> 3ad2362340268a5d637d4e9753be6f3810b485d8
  postBarang,
  updateBarang,
} from "../controllers/barangControllers.js";

export const routerBarang = express.Router();

<<<<<<< HEAD
routerBarang.get("/barang", getBarang);
routerBarang.post("/barang", postBarang);
routerBarang.put("/barang/:id", updateBarang);
=======
routerBarang.get("/barang", Getbarang);
routerBarang.post("/barang", postBarang);
routerBarang.put("/barang/:id", updateBarang);
routerBarang.delete("/barang/:id", deleteBarang);
>>>>>>> 3ad2362340268a5d637d4e9753be6f3810b485d8
