const express = require("express");
const router = express.Router();

const protected = require("../middlewares/protected");
const authorizeRole = require("../middlewares/authorizeRole");
const adminProtected = require("../middlewares/adminProtected");

const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} = require("../controllers/userController");

router.get("/", adminProtected, getAllUsers);

router.get("/:id", protected, authorizeRole("admin", "enseignant", "etudiant"), getUserById);

router.put("/:id", protected, authorizeRole("admin", "enseignant", "etudiant"), updateUser);

router.delete("/:id", adminProtected, deleteUser);

module.exports = router;