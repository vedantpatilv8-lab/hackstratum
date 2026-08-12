import express from "express";

import {
  getStudyMaterials,
  getStudyMaterialBySlug,
  getStudyMaterialsByCategory,
  createStudyMaterial,
  updateStudyMaterial,
  deleteStudyMaterial,
} from "../controllers/studyMaterialController.js";

const router = express.Router();

// ============================================
// GET ALL
// ============================================
router.get("/", getStudyMaterials);

// ============================================
// GET BY CATEGORY
// ============================================
router.get(
  "/category/:category",
  getStudyMaterialsByCategory
);

// ============================================
// GET BY SLUG
// ============================================
router.get(
  "/:slug",
  getStudyMaterialBySlug
);

// ============================================
// CREATE
// ============================================
router.post(
  "/",
  createStudyMaterial
);

// ============================================
// UPDATE
// ============================================
router.put(
  "/:id",
  updateStudyMaterial
);

// ============================================
// DELETE
// ============================================
router.delete(
  "/:id",
  deleteStudyMaterial
);

export default router;