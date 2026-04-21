const express = require("express");
const router = express.Router();

const protected = require("../middlewares/protected");
const authorizeRole = require("../middlewares/authorizeRole");
const adminProtected = require("../middlewares/adminProtected");

const {
  getAllPortfolios,
  getPortfolioById,
  createPortfolio,
  updatePortfolio,
  deletePortfolio
} = require("../controllers/portfolioController");

router.get("/", protected, authorizeRole("admin", "enseignant", "etudiant"), getAllPortfolios);

router.get("/:id", protected, authorizeRole("admin", "enseignant", "etudiant"), getPortfolioById);

router.post("/", protected, authorizeRole("admin", "etudiant"), createPortfolio);

router.put("/:id", protected, authorizeRole("admin", "etudiant"), updatePortfolio);

router.delete("/:id", adminProtected, deletePortfolio);

module.exports = router;