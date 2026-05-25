import express from "express";
import { googleAuth, logout } from "../controllers/auth.controller.js";

const authRouter = express.Router();
authRouter.get("/google", googleAuth);
authRouter.get("/logout", logout);

export default authRouter;
