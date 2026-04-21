const express = require("express");
const router = express.Router();

const adminProtected = require("../middlewares/adminProtected");

const {
  getAllAdmins,
  getAdminById,
  createAdmin,
  updateAdmin,
  deleteAdmin
} = require("../controllers/adminController");

router.get("/", adminProtected, getAllAdmins);
router.get("/:id", adminProtected, getAdminById);
router.put("/:id", adminProtected, updateAdmin);
router.delete("/:id", adminProtected, deleteAdmin);

module.exports = router;