import express from "express";

import {
  getModules,
  getModuleById,
  getTopic,
  getLevel,
  submitLevel,
} from "../controllers/moduleController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| MODULE CATALOGUE
|--------------------------------------------------------------------------
*/

router.get("/", getModules);

/*
|--------------------------------------------------------------------------
| SINGLE MODULE
|--------------------------------------------------------------------------
*/

router.get("/:moduleId", getModuleById);

/*
|--------------------------------------------------------------------------
| SINGLE TOPIC
|--------------------------------------------------------------------------
|
| topicRef can be topic ID OR topic slug.
|--------------------------------------------------------------------------
*/

router.get(
  "/:moduleId/topics/:topicRef",
  getTopic
);

/*
|--------------------------------------------------------------------------
| SINGLE LEVEL
|--------------------------------------------------------------------------
|
| topicRef can be topic ID OR topic slug.
|
| Example:
|
| /api/modules/65abc/topics/65def/levels/1
|
| OR
|
| /api/modules/65abc/topics/linux/levels/1
|--------------------------------------------------------------------------
*/

router.get(
  "/:moduleId/topics/:topicRef/levels/:levelNumber",
  getLevel
);

/*
|--------------------------------------------------------------------------
| SUBMIT LEVEL
|--------------------------------------------------------------------------
*/

router.post(
  "/:moduleId/topics/:topicRef/levels/:levelNumber/submit",
  protect,
  submitLevel
);

export default router;