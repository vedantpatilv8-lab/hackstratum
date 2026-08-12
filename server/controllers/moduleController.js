import mongoose from "mongoose";
import Module from "../models/Module.js";
import User from "../models/User.js";
import { calculateLevel } from "../utils/gamification.js";

/*
|--------------------------------------------------------------------------
| GET ALL MODULES
|--------------------------------------------------------------------------
*/

export const getModules = async (req, res) => {
  try {
    const modules = await Module.find()
      .select(
        "title slug description icon published topics._id topics.title topics.slug topics.description topics.levels.levelNumber topics.levels.title"
      )
      .sort({ createdAt: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: modules.length,
      modules,
    });
  } catch (error) {
    console.error("getModules error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch modules",
    });
  }
};

/*
|--------------------------------------------------------------------------
| GET MODULE BY ID
|--------------------------------------------------------------------------
|
| Quiz answers/explanations are never exposed here.
|--------------------------------------------------------------------------
*/

export const getModuleById = async (req, res) => {
  try {
    const { moduleId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(moduleId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid module ID",
      });
    }

    const module = await Module.findById(moduleId).lean();

    if (!module) {
      return res.status(404).json({
        success: false,
        message: "Module not found",
      });
    }

    if (Array.isArray(module.topics)) {
      module.topics = module.topics.map((topic) => ({
        ...topic,
        levels: Array.isArray(topic.levels)
          ? topic.levels.map((level) => ({
              _id: level._id,
              levelNumber: level.levelNumber,
              title: level.title,
              description: level.description,
              questions: Array.isArray(level.questions)
                ? level.questions.map((question) => ({
                    _id: question._id,
                    question: question.question,
                    options: question.options,
                  }))
                : [],
            }))
          : [],
      }));
    }

    return res.status(200).json({
      success: true,
      module,
    });
  } catch (error) {
    console.error("getModuleById error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch module",
    });
  }
};

/*
|--------------------------------------------------------------------------
| GET TOPIC
|--------------------------------------------------------------------------
|
| Accepts either:
|
| /topics/65abc...
|
| OR
|
| /topics/linux
|--------------------------------------------------------------------------
*/

export const getTopic = async (req, res) => {
  try {
    const { moduleId, topicRef } = req.params;

    if (!mongoose.Types.ObjectId.isValid(moduleId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid module ID",
      });
    }

    const module = await Module.findById(moduleId).lean();

    if (!module) {
      return res.status(404).json({
        success: false,
        message: "Module not found",
      });
    }

    const topic = module.topics?.find((item) => {
      const idMatches =
        mongoose.Types.ObjectId.isValid(topicRef) &&
        item._id?.toString() === topicRef;

      const slugMatches =
        String(item.slug || "").toLowerCase() ===
        String(topicRef || "").toLowerCase();

      return idMatches || slugMatches;
    });

    if (!topic) {
      return res.status(404).json({
        success: false,
        message: "Topic not found",
      });
    }

    return res.status(200).json({
      success: true,
      moduleId: module._id,
      moduleTitle: module.title,
      topic,
    });
  } catch (error) {
    console.error("getTopic error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch topic",
    });
  }
};

/*
|--------------------------------------------------------------------------
| GET SINGLE LEVEL
|--------------------------------------------------------------------------
|
| IMPORTANT:
|
| topicRef can be:
|
| 1. topic ObjectId
| 2. topic slug
|
| This fixes:
|
| /modules/:moduleId/topics/:topicId/levels/:levelNumber
|
| as well as:
|
| /modules/:moduleId/topics/:topicSlug/levels/:levelNumber
|--------------------------------------------------------------------------
*/

export const getLevel = async (req, res) => {
  try {
    const {
      moduleId,
      topicRef,
      levelNumber,
    } = req.params;

    // Validate module ID
    if (!mongoose.Types.ObjectId.isValid(moduleId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid module ID",
      });
    }

    // Validate level number
    const parsedLevelNumber = Number(levelNumber);

    if (
      !Number.isInteger(parsedLevelNumber) ||
      parsedLevelNumber < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid level number",
      });
    }

    const module = await Module.findById(moduleId).lean();

    if (!module) {
      return res.status(404).json({
        success: false,
        message: "Module not found",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | FIND TOPIC BY ID OR SLUG
    |--------------------------------------------------------------------------
    */

    const topic = module.topics?.find((item) => {
      const topicIdMatches =
        mongoose.Types.ObjectId.isValid(topicRef) &&
        item._id?.toString() === topicRef;

      const topicSlugMatches =
        String(item.slug || "").toLowerCase() ===
        String(topicRef || "").toLowerCase();

      return topicIdMatches || topicSlugMatches;
    });

    if (!topic) {
      console.log("Topic lookup failed:", {
        moduleId,
        topicRef,
        availableTopics:
          module.topics?.map((topic) => ({
            id: topic._id?.toString(),
            slug: topic.slug,
            title: topic.title,
          })),
      });

      return res.status(404).json({
        success: false,
        message: "Topic not found",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | FIND LEVEL
    |--------------------------------------------------------------------------
    */

    const level = topic.levels?.find(
      (item) =>
        Number(item.levelNumber) === parsedLevelNumber
    );

    if (!level) {
      return res.status(404).json({
        success: false,
        message: "Level not found",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | HIDE ANSWERS
    |--------------------------------------------------------------------------
    */

    const safeQuestions = Array.isArray(level.questions)
      ? level.questions.map((question) => ({
          _id: question._id,
          question: question.question,
          options: question.options,
        }))
      : [];

    return res.status(200).json({
      success: true,

      moduleId: module._id,
      moduleTitle: module.title,

      topic: {
        _id: topic._id,
        title: topic.title,
        slug: topic.slug,
        description: topic.description,
      },

      level: {
        _id: level._id,
        levelNumber: level.levelNumber,
        title: level.title,
        description: level.description,
        totalQuestions: safeQuestions.length,
        questions: safeQuestions,
      },
    });
  } catch (error) {
    console.error("getLevel error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch level",
    });
  }
};

/*
|--------------------------------------------------------------------------
| SUBMIT LEVEL
|--------------------------------------------------------------------------
*/

export const submitLevel = async (req, res) => {
  try {
    const {
      moduleId,
      topicRef,
      levelNumber,
    } = req.params;

    const { answers } = req.body;

    if (!answers || typeof answers !== "object") {
      return res.status(400).json({
        success: false,
        message: "Answers are required",
      });
    }

    if (!req.user || !req.user._id) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(moduleId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid module ID",
      });
    }

    const parsedLevelNumber = Number(levelNumber);

    if (
      !Number.isInteger(parsedLevelNumber) ||
      parsedLevelNumber < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid level number",
      });
    }

    const module = await Module.findById(moduleId);

    if (!module) {
      return res.status(404).json({
        success: false,
        message: "Module not found",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | FIND TOPIC BY ID OR SLUG
    |--------------------------------------------------------------------------
    */

    const topic = module.topics?.find((item) => {
      const idMatches =
        mongoose.Types.ObjectId.isValid(topicRef) &&
        item._id?.toString() === topicRef;

      const slugMatches =
        String(item.slug || "").toLowerCase() ===
        String(topicRef || "").toLowerCase();

      return idMatches || slugMatches;
    });

    if (!topic) {
      return res.status(404).json({
        success: false,
        message: "Topic not found",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | FIND LEVEL
    |--------------------------------------------------------------------------
    */

    const level = topic.levels?.find(
      (item) =>
        Number(item.levelNumber) === parsedLevelNumber
    );

    if (!level) {
      return res.status(404).json({
        success: false,
        message: "Level not found",
      });
    }

    /*
    |--------------------------------------------------------------------------
    | CHECK ANSWERS
    |--------------------------------------------------------------------------
    */

    let correctCount = 0;

    const results = level.questions.map((question) => {
      const questionId = question._id.toString();

      const selectedAnswer = answers[questionId];

      const selectedIndex =
        selectedAnswer === undefined ||
        selectedAnswer === null
          ? null
          : Number(selectedAnswer);

      const correct =
        selectedIndex === question.correctIndex;

      if (correct) {
        correctCount += 1;
      }

      return {
        questionId: question._id,
        question: question.question,
        selectedIndex,
        correct,
        correctIndex: question.correctIndex,
        explanation: question.explanation,
      };
    });

    const totalQuestions = level.questions.length;

    const scorePercentage =
      totalQuestions > 0
        ? Math.round(
            (correctCount / totalQuestions) * 100
          )
        : 0;

    const xpEarned = correctCount * 5;

    /*
    |--------------------------------------------------------------------------
    | UPDATE USER XP
    |--------------------------------------------------------------------------
    */

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const oldXP = Number(user.xp || 0);

    user.xp = oldXP + xpEarned;
    user.level = calculateLevel(user.xp);

    await user.save();

    return res.status(200).json({
      success: true,

      result: {
        score: correctCount,
        total: totalQuestions,
        percentage: scorePercentage,
        passed: scorePercentage >= 70,
      },

      xp: {
        earned: xpEarned,
        total: user.xp,
        level: user.level,
      },

      results,
    });
  } catch (error) {
    console.error("submitLevel error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit level",
    });
  }
};