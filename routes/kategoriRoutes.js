import express from "express";
import {
  deleteKategori,
  getKategori,
  postKategori,
  updateKategori,
} from "../controllers/kategoriControllers.js";

export const routerKategori = express.Router();

routerKategori.get("/kategori", getKategori);
routerKategori.post("/kategori", postKategori);
routerKategori.put("/kategori/:id", updateKategori);
routerKategori.delete("/kategori/:id", deleteKategori);
