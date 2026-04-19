import express from "express";
import { getRuangan, postRuangan } from "../controllers/ruanganControllers.js";

export const RuanganRouter = express.Router();

RuanganRouter.get("/ruangan", getRuangan);
RuanganRouter.post("/ruangan", postRuangan);
