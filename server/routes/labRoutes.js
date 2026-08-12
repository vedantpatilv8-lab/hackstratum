import express from "express";

import {
  getAllLabs,
  getLabById,
  submitLab,
} from "../controllers/labController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| GET ALL LABS
|--------------------------------------------------------------------------
*/

router.get("/", protect, getAllLabs);

/*
|--------------------------------------------------------------------------
| LAB DETAILS
|--------------------------------------------------------------------------
*/

router.get("/:id", protect, getLabById);

/*
|--------------------------------------------------------------------------
| SUBMIT FLAG
|--------------------------------------------------------------------------
*/

router.post("/:id/submit", protect, submitLab);

export default router;