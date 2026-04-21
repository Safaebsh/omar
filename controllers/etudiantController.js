const asyncHandler = require("express-async-handler");

const {
  Etudiant,
  validateCreateEtudiant,
  validateUpdateEtudiant
} = require("../models/Etudiant");


/**
 * @desc Get all etudiants
 * @route /api/etudiants
 * @method GET
 * @access public
 */
module.exports.getAllEtudiants = asyncHandler(async (req, res) => {
  const etudiants = await Etudiant.find().populate("idUser");

  res.status(200).json(etudiants);
});


/**
 * @desc Get etudiant by id
 * @route /api/etudiants/:id
 * @method GET
 * @access public
 */
module.exports.getEtudiantById = asyncHandler(async (req, res) => {
  const etudiant = await Etudiant.findById(req.params.id).populate("idUser");

  if (!etudiant) {
    return res.status(404).json({ message: "Etudiant not found" });
  }

  res.status(200).json(etudiant);
});


/**
 * @desc Create etudiant
 * @route /api/etudiants
 * @method POST
 * @access private
 */
module.exports.createEtudiant = asyncHandler(async (req, res) => {
  const { error } = validateCreateEtudiant(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const etudiant = new Etudiant({
    idUser: req.body.idUser,
    niveau: req.body.niveau,
    specialite: req.body.specialite,
    competences: req.body.competences,
    description: req.body.description,
    note: req.body.note
  });

  const result = await etudiant.save();

  res.status(201).json(result);
});


/**
 * @desc Update etudiant
 * @route /api/etudiants/:id
 * @method PUT
 * @access private
 */
module.exports.updateEtudiant = asyncHandler(async (req, res) => {
  const { error } = validateUpdateEtudiant(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const etudiant = await Etudiant.findById(req.params.id);

  if (!etudiant) {
    return res.status(404).json({ message: "Etudiant not found" });
  }

  if (req.body.idUser !== undefined) {
    etudiant.idUser = req.body.idUser;
  }

  if (req.body.niveau !== undefined) {
    etudiant.niveau = req.body.niveau;
  }

  if (req.body.specialite !== undefined) {
    etudiant.specialite = req.body.specialite;
  }

  if (req.body.competences !== undefined) {
    etudiant.competences = req.body.competences;
  }

  if (req.body.description !== undefined) {
    etudiant.description = req.body.description;
  }

  if (req.body.note !== undefined) {
    etudiant.note = req.body.note;
  }

  const updatedEtudiant = await etudiant.save();

  res.status(200).json(updatedEtudiant);
});


/**
 * @desc Delete etudiant
 * @route /api/etudiants/:id
 * @method DELETE
 * @access private
 */
module.exports.deleteEtudiant = asyncHandler(async (req, res) => {
  const etudiant = await Etudiant.findById(req.params.id);

  if (!etudiant) {
    return res.status(404).json({ message: "Etudiant not found" });
  }

  await Etudiant.findByIdAndDelete(req.params.id);

  res.status(200).json({ message: "Etudiant has been deleted" });
});