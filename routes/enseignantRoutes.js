const express = require("express");
const router = express.Router();

const protected = require("../middlewares/protected");
const authorizeRole = require("../middlewares/authorizeRole");
const adminProtected = require("../middlewares/adminProtected");

const {
  getAllEnseignants,
  getEnseignantById,
  createEnseignant,
  updateEnseignant,
  deleteEnseignant
} = require("../controllers/enseignantController");

router.get("/", adminProtected, getAllEnseignants);

router.get("/:id", protected, authorizeRole("admin", "enseignant"), getEnseignantById);

router.post("/", adminProtected, createEnseignant);

router.put("/:id", adminProtected, updateEnseignant);

router.delete("/:id", adminProtected, deleteEnseignant);

module.exports = router;