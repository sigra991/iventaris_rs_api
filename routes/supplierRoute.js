import express from "express";
import {
  postSupplier,
  getSupplier,
  editSupplier,
  deleteSuplier,
} from "../controllers/supplierControllers.js";

export const routerSupplier = express.Router();

routerSupplier.get("/suplier", getSupplier);
routerSupplier.post("/suplier", postSupplier);
routerSupplier.put("/suplier/:id", editSupplier);
routerSupplier.delete("/suplier/:id", deleteSuplier);
