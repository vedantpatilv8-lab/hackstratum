import Lab from "../models/Lab.js";
import User from "../models/User.js";
import { calculateLevel } from "../utils/gamification.js";

/*
|--------------------------------------------------------------------------
| GET ALL LABS
|--------------------------------------------------------------------------
*/
export const getAllLabs = async (req, res) => {
  try {
    const labs = await Lab.find({ published: true })
      .select("title slug description category difficulty points")
      .lean();

    return res.status(200).json({
      success: true,
      labs,
    });
  } catch (error) {
    console.error("getAllLabs error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch labs",
    });
  }
};

/*
|--------------------------------------------------------------------------
| GET SINGLE LAB
|--------------------------------------------------------------------------
*/
export const getLabById = async (req, res) => {
  try {
    const { id } = req.params;

    const lab = await Lab.findById(id).lean();

    if (!lab) {
      return res.status(404).json({
        success: false,
        message: "Lab not found",
      });
    }

    /*
    Never send the actual flag to the frontend.
    */

    const safeLab = {
      _id: lab._id,
      title: lab.title,
      slug: lab.slug,
      description: lab.description,
      category: lab.category,
      difficulty: lab.difficulty,
      points: lab.points,
      objective: lab.objective,
      hints: Array.isArray(lab.hints)
        ? lab.hints.map((hint) => ({
            _id: hint._id,
            cost: hint.cost || 0,
            text: hint.text || hint.description || "",
          }))
        : [],
      terminal: lab.terminal || [],
      published: lab.published,
    };

    return res.status(200).json({
      success: true,
      lab: safeLab,
    });
  } catch (error) {
    console.error("getLabById error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch lab",
    });
  }
};

/*
|--------------------------------------------------------------------------
| SUBMIT LAB FLAG
|--------------------------------------------------------------------------
*/
export const submitLab = async (req, res) => {
  try {
    const { id } = req.params;
    const { flag } = req.body;

    if (!req.user?._id) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (!flag || typeof flag !== "string") {
      return res.status(400).json({
        success: false,
        message: "Flag is required",
      });
    }

    const lab = await Lab.findById(id);

    if (!lab) {
      return res.status(404).json({
        success: false,
        message: "Lab not found",
      });
    }

    /*
    Compare normalized values.
    */
    const submittedFlag = flag.trim();
    const correctFlag = String(lab.flag || "").trim();

    const correct = submittedFlag === correctFlag;

    if (!correct) {
      return res.status(400).json({
        success: false,
        correct: false,
        message: "FLAG REJECTED",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const xpEarned = Number(lab.points || 0);

    user.xp = Number(user.xp || 0) + xpEarned;
    user.level = calculateLevel(user.xp);

    await user.save();

    return res.status(200).json({
      success: true,
      correct: true,
      isCorrect: true,

      message: "MISSION COMPLETE",

      xpEarned,

      xp: {
        earned: xpEarned,
        total: user.xp,
        level: user.level,
      },
    });
  } catch (error) {
    console.error("submitLab error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit lab",
    });
  }
};