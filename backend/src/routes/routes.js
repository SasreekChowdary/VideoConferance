import { Router } from "express";
import { login, register, tokenLogin , addToHistory ,getUserHistory } from "../controllers/auth.controller.js";
const router = Router();
router.route("/login").post(login);
router.route("/register").post(register);
router.route("/tokenLogin").post(tokenLogin);
router.route("/add_to_activity").post(addToHistory);
router.route("/get_all_activity").get(getUserHistory);
export default router;