const express = require("express");
const router = express.Router();

const adminProtected = require("../middlewares/adminProtected");

const {
  getAllStatistiques,
  getStatistiqueById,
  createStatistique,
  updateStatistique,
  deleteStatistique
} = require("../controllers/statsController");

router.get("/", adminProtected, getAllStatistiques);
router.get("/:id", adminProtected, getStatistiqueById);
router.post("/", adminProtected, createStatistique);
router.put("/:id", adminProtected, updateStatistique);
router.delete("/:id", adminProtected, deleteStatistique);

module.exports = router;