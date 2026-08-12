import express from "express";

import {
  getQuizzes,
  getQuizById,
  answerQuiz,
  getCategories,
} from "../controllers/quizController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| ALL QUIZ ROUTES REQUIRE LOGIN
|--------------------------------------------------------------------------
*/

router.use(protect);

/*
|--------------------------------------------------------------------------
| GET ALL QUIZZES
|--------------------------------------------------------------------------
*/

router.get("/", getQuizzes);

/*
|--------------------------------------------------------------------------
| GET CATEGORIES
|--------------------------------------------------------------------------
*/

router.get("/categories", getCategories);

/*
|--------------------------------------------------------------------------
| GET SINGLE QUIZ
|--------------------------------------------------------------------------
*/

router.get("/:id", getQuizById);

/*
|--------------------------------------------------------------------------
| ANSWER QUIZ
|--------------------------------------------------------------------------
*/

router.post("/:id/answer", answerQuiz);

export default router;