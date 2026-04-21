const express = require("express");
const router = express.Router();

const protected = require("../middlewares/protected");
const authorizeRole = require("../middlewares/authorizeRole");
const adminProtected = require("../middlewares/adminProtected");

const {
  getAllProjets,
  getProjetById,
  createProjet,
  updateProjet,
  deleteProjet
} = require("../controllers/projectController");

router.get("/", protected, authorizeRole("admin", "enseignant", "etudiant"), getAllProjets);

router.get("/:id", protected, authorizeRole("admin", "enseignant", "etudiant"), getProjetById);

router.post("/", protected, authorizeRole("admin", "enseignant"), createProjet);

router.put("/:id", protected, authorizeRole("admin", "enseignant", "etudiant"), updateProjet);

router.delete("/:id", adminProtected, deleteProjet);

module.exports = router;