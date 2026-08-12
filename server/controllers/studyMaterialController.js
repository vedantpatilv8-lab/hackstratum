import StudyMaterial from "../models/StudyMaterial.js";

// ============================================
// GET ALL PUBLISHED STUDY MATERIALS
// ============================================
export const getStudyMaterials = async (req, res) => {
  try {
    const materials = await StudyMaterial.find({
      published: true,
    })
      .populate("relatedModules")
      .populate("relatedChallenges")
      .populate("relatedLabs")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: materials.length,
      data: materials,
    });
  } catch (error) {
    console.error(
      "GET STUDY MATERIALS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch study materials",
      error: error.message,
    });
  }
};

// ============================================
// GET ONE STUDY MATERIAL BY SLUG
// ============================================
export const getStudyMaterialBySlug = async (
  req,
  res
) => {
  try {
    const { slug } = req.params;

    const material = await StudyMaterial.findOne({
      slug,
      published: true,
    })
      .populate("relatedModules")
      .populate("relatedChallenges")
      .populate("relatedLabs");

    if (!material) {
      return res.status(404).json({
        success: false,
        message: "Study material not found",
      });
    }

    res.status(200).json({
      success: true,
      data: material,
    });
  } catch (error) {
    console.error(
      "GET STUDY MATERIAL BY SLUG ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch study material",
      error: error.message,
    });
  }
};

// ============================================
// GET STUDY MATERIALS BY CATEGORY
// ============================================
export const getStudyMaterialsByCategory = async (
  req,
  res
) => {
  try {
    const { category } = req.params;

    const materials = await StudyMaterial.find({
      category,
      published: true,
    })
      .populate("relatedModules")
      .populate("relatedChallenges")
      .populate("relatedLabs")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: materials.length,
      data: materials,
    });
  } catch (error) {
    console.error(
      "GET STUDY MATERIALS BY CATEGORY ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to fetch study materials by category",
      error: error.message,
    });
  }
};

// ============================================
// CREATE STUDY MATERIAL
// ============================================
export const createStudyMaterial = async (
  req,
  res
) => {
  try {
    console.log("");
    console.log(
      "============================================"
    );
    console.log("CREATE STUDY MATERIAL REQUEST RECEIVED");
    console.log(
      "============================================"
    );

    console.log("Request body:");
    console.log(
      JSON.stringify(req.body, null, 2)
    );

    // Make sure the body exists
    if (
      !req.body ||
      Object.keys(req.body).length === 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Request body is empty. Send JSON data in the request body.",
      });
    }

    const studyMaterial =
      await StudyMaterial.create(req.body);

    console.log(
      "Study material created successfully:"
    );

    console.log({
      id: studyMaterial._id,
      title: studyMaterial.title,
      slug: studyMaterial.slug,
    });

    console.log(
      "============================================"
    );

    res.status(201).json({
      success: true,
      message:
        "Study material created successfully",
      data: studyMaterial,
    });
  } catch (error) {
    console.error("");
    console.error(
      "============================================"
    );
    console.error(
      "CREATE STUDY MATERIAL ERROR"
    );
    console.error(
      "============================================"
    );
    console.error(error);

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message:
          "A study material with this slug already exists.",
        error: error.message,
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message:
          "Study material validation failed.",
        errors: Object.values(
          error.errors
        ).map((item) => item.message),
      });
    }

    res.status(500).json({
      success: false,
      message:
        "Failed to create study material",
      error: error.message,
    });
  }
};

// ============================================
// UPDATE STUDY MATERIAL
// ============================================
export const updateStudyMaterial = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const studyMaterial =
      await StudyMaterial.findByIdAndUpdate(
        id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      )
        .populate("relatedModules")
        .populate("relatedChallenges")
        .populate("relatedLabs");

    if (!studyMaterial) {
      return res.status(404).json({
        success: false,
        message: "Study material not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Study material updated successfully",
      data: studyMaterial,
    });
  } catch (error) {
    console.error(
      "UPDATE STUDY MATERIAL ERROR:",
      error
    );

    res.status(400).json({
      success: false,
      message:
        "Failed to update study material",
      error: error.message,
    });
  }
};

// ============================================
// DELETE STUDY MATERIAL
// ============================================
export const deleteStudyMaterial = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const studyMaterial =
      await StudyMaterial.findByIdAndDelete(id);

    if (!studyMaterial) {
      return res.status(404).json({
        success: false,
        message: "Study material not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Study material deleted successfully",
    });
  } catch (error) {
    console.error(
      "DELETE STUDY MATERIAL ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to delete study material",
      error: error.message,
    });
  }
};