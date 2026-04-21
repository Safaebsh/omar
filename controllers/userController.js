// Importer asyncHandler (gérer erreurs async)
const asyncHandler = require("express-async-handler");

// Importer bcrypt (pour hash mot de passe)
const bcrypt = require("bcryptjs");

// Importer User + validations
const {
  User,
  validateUpdateUser,
  validateChangePassword
} = require("../models/User");


// ============================
// GET ALL USERS
// ============================

module.exports.getAllUsers = asyncHandler(async (req, res) => {

  const { pageNumber = 1 } = req.query;

  const usersPerPage = 2;

  const users = await User.find()
    .select("-motDePasse")
    .skip((pageNumber - 1) * usersPerPage)
    .limit(usersPerPage);

  res.status(200).json(users);
});


// ============================
// GET USER BY ID
// ============================

module.exports.getUserById = asyncHandler(async (req, res) => {

  const user = await User.findById(req.params.id)
    .select("-motDePasse");

  if (user) {
    res.status(200).json(user);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});


// ============================
// UPDATE USER
// ============================

module.exports.updateUser = asyncHandler(async (req, res) => {

  const { error } = validateUpdateUser(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        nom: req.body.nom,
        email: req.body.email
        // role: req.body.role   // ajoute ça seulement si tu veux permettre update du rôle
      }
    },
    {
      new: true
    }
  ).select("-motDePasse");

  if (user) {
    res.status(200).json(user);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});


// ============================
// DELETE USER
// ============================

module.exports.deleteUser = asyncHandler(async (req, res) => {

  const user = await User.findById(req.params.id);

  if (user) {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "User has been deleted" });
  } else {
    res.status(404).json({ message: "User not found" });
  }
});