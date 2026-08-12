import mongoose from "mongoose";
import Quiz from "../models/Quiz.js";
import User from "../models/User.js";
import { calculateLevel } from "../utils/gamification.js";

/*
|--------------------------------------------------------------------------
| GET QUIZZES
|--------------------------------------------------------------------------
*/

export const getQuizzes = async (req, res) => {
  try {
    const { category, difficulty } = req.query;

    const filter = {};

    if (category && category !== "all") {
      filter.category = category;
    }

    if (difficulty && difficulty !== "all") {
      filter.difficulty = difficulty;
    }

    const quizzes = await Quiz.find(filter)
      .select(
        "_id title question options category difficulty"
      )
      .sort({ createdAt: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: quizzes.length,
      quizzes,
    });
  } catch (error) {
    console.error("getQuizzes error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to load quizzes",
    });
  }
};

/*
|--------------------------------------------------------------------------
| GET SINGLE QUIZ
|--------------------------------------------------------------------------
*/

export const getQuizById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID",
      });
    }

    const quiz = await Quiz.findById(id)
      .select(
        "_id title question options category difficulty"
      )
      .lean();

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    return res.status(200).json({
      success: true,
      quiz,
    });
  } catch (error) {
    console.error("getQuizById error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to load quiz",
    });
  }
};

/*
|--------------------------------------------------------------------------
| ANSWER QUIZ
|--------------------------------------------------------------------------
*/

export const answerQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    const { selectedIndex } = req.body;

    if (!req.user || !req.user._id) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID",
      });
    }

    if (
      selectedIndex === undefined ||
      selectedIndex === null
    ) {
      return res.status(400).json({
        success: false,
        message: "selectedIndex is required",
      });
    }

    const quiz = await Quiz.findById(id);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    const selected = Number(selectedIndex);

    const correct =
      selected === Number(quiz.correctIndex);

    let xpEarned = 0;

    if (correct) {
      xpEarned = 10;

      const user = await User.findById(req.user._id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      user.xp = Number(user.xp || 0) + xpEarned;
      user.level = calculateLevel(user.xp);

      await user.save();

      return res.status(200).json({
        success: true,
        correct: true,
        correctIndex: quiz.correctIndex,
        explanation: quiz.explanation,
        xpEarned,
        xp: user.xp,
        level: user.level,
      });
    }

    return res.status(200).json({
      success: true,
      correct: false,
      correctIndex: quiz.correctIndex,
      explanation: quiz.explanation,
      xpEarned: 0,
    });
  } catch (error) {
    console.error("answerQuiz error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit answer",
    });
  }
};

/*
|--------------------------------------------------------------------------
| GET CATEGORIES
|--------------------------------------------------------------------------
*/

export const getCategories = async (req, res) => {
  try {
    const categories = await Quiz.distinct("category");

    return res.status(200).json({
      success: true,
      categories,
    });
  } catch (error) {
    console.error("getCategories error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to load categories",
    });
  }
};