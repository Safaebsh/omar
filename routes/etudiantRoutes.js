const express = require("express");
const router = express.Router();

const protected = require("../middlewares/protected");
const authorizeRole = require("../middlewares/authorizeRole");
const adminProtected = require("../middlewares/adminProtected");

const {
  getAllEtudiants,
  getEtudiantById,
  createEtudiant,
  updateEtudiant,
  deleteEtudiant
} = require("../controllers/etudiantController");

router.get("/", adminProtected, getAllEtudiants);

router.get("/:id", protected, authorizeRole("admin", "etudiant"), getEtudiantById);

router.post("/", adminProtected, createEtudiant);

router.put("/:id", adminProtected, updateEtudiant);

router.delete("/:id", adminProtected, deleteEtudiant);

module.exports = router;