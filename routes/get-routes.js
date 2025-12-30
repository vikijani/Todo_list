import express from "express";

import GetController from "../controllers/get-controller.js";

const router = express.Router();


router.get("/", GetController.homePage);
router.get("/get-all-tasks", GetController.getAllTask);

export default router;