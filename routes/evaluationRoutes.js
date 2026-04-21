const express = require("express");
const router = express.Router();

const protected = require("../middlewares/protected");
const authorizeRole = require("../middlewares/authorizeRole");

const {
  getAllEvaluations,
  getEvaluationById,
  createEvaluation,
  updateEvaluation,
  deleteEvaluation
} = require("../controllers/evaluationController");

router.get("/", protected, authorizeRole("admin", "enseignant", "etudiant"), getAllEvaluations);

router.get("/:id", protected, authorizeRole("admin", "enseignant", "etudiant"), getEvaluationById);

router.post("/", protected, authorizeRole("admin", "enseignant"), createEvaluation);

router.put("/:id", protected, authorizeRole("admin", "enseignant"), updateEvaluation);

router.delete("/:id", protected, authorizeRole("admin", "enseignant"), deleteEvaluation);

module.exports = router;