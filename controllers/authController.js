const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");

const {
  User,
  validateLoginUser,
  validateRegisterUser
} = require("../models/User");

const { Admin } = require("../models/Admin");
const { Enseignant } = require("../models/Enseignant");
const { Etudiant } = require("../models/Etudiant");

/**
 * @desc Register New User
 * @route /api/auth/register
 * @method POST
 * @access public
 */
module.exports.register = asyncHandler(async (req, res) => {
  const { error } = validateRegisterUser(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  let user = await User.findOne({ email: req.body.email });

  if (user) {
    return res.status(400).json({ message: "Cet utilisateur existe déjà" });
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(req.body.motDePasse, salt);

  user = new User({
    nom: req.body.nom,
    email: req.body.email,
    motDePasse: hashedPassword,
    role: req.body.role
  });

  const result = await user.save();

  if (req.body.role === "admin") {
    await Admin.create({
      idUser: result._id
    });
  } else if (req.body.role === "enseignant") {
    await Enseignant.create({
      idUser: result._id,
      filiere: req.body.filiere,
      departement: req.body.departement
    });
  } else if (req.body.role === "etudiant") {
    await Etudiant.create({
      idUser: result._id,
      niveau: req.body.niveau,
      specialite: req.body.specialite,
      competences: req.body.competences || [],
      description: req.body.description || "",
      note: req.body.note
    });
  }

  const token = user.generateToken();
  const { motDePasse, ...other } = result._doc;

  res.status(201).json({
    message: "Compte créé avec succès",
    ...other,
    token
  });
});

/**
 * @desc Login User
 * @route /api/auth/login
 * @method POST
 * @access public
 */
module.exports.login = asyncHandler(async (req, res) => {
  const { error } = validateLoginUser(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const user = await User.findOne({ email: req.body.email });

  if (!user) {
    return res.status(400).json({ message: "Email ou mot de passe invalide" });
  }

  const isPasswordMatch = await bcrypt.compare(
    req.body.motDePasse,
    user.motDePasse
  );

  if (!isPasswordMatch) {
    return res.status(400).json({ message: "Email ou mot de passe invalide" });
  }

  const token = user.generateToken();
  const { motDePasse, ...other } = user._doc;

  res.status(200).json({
    message: "Connexion réussie",
    ...other,
    token
  });
});