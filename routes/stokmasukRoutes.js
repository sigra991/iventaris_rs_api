import express from "express";
import {
  Getstokmasuk,
  PostStokmasuk,
} from "../controllers/stokmasukController.js";

export const routerStokmasuk = express.Router();

routerStokmasuk.get("/stokmasuk", Getstokmasuk);
routerStokmasuk.post("/stokmasuk", PostStokmasuk);
