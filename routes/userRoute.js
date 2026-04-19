import express from "express";
import {
  deleteUser,
  getUser,
  loginUser,
  Registeruser,
} from "../controllers/userContollers.js";

export const routerUser = express.Router();

routerUser.get("/user", getUser);
routerUser.delete("/user/:id", deleteUser);
routerUser.post("/register", Registeruser);
routerUser.post("/login", loginUser);
