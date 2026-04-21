const asyncHandler = require("express-async-handler");

const {
  Enseignant,
  validateCreateEnseignant,
  validateUpdateEnseignant
} = require("../models/Enseignant");


/**
 * @desc Get all enseignants
 * @route /api/enseignants
 * @method GET
 * @access public
 */
module.exports.getAllEnseignants = asyncHandler(async (req, res) => {
  const enseignants = await Enseignant.find().populate("idUser");

  res.status(200).json(enseignants);
});


/**
 * @desc Get enseignant by id
 * @route /api/enseignants/:id
 * @method GET
 * @access public
 */
module.exports.getEnseignantById = asyncHandler(async (req, res) => {
  const enseignant = await Enseignant.findById(req.params.id).populate("idUser");

  if (enseignant) {
    res.status(200).json(enseignant);
  } else {
    res.status(404).json({ message: "Enseignant not found" });
  }
});


/**
 * @desc Create enseignant
 * @route /api/enseignants
 * @method POST
 * @access private
 */
module.exports.createEnseignant = asyncHandler(async (req, res) => {
  const { error } = validateCreateEnseignant(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const enseignant = new Enseignant({
    idUser: req.body.idUser,
    filiere: req.body.filiere,
    departement: req.body.departement
  });

  const result = await enseignant.save();

  res.status(201).json(result);
});


/**
 * @desc Update enseignant
 * @route /api/enseignants/:id
 * @method PUT
 * @access private
 */
module.exports.updateEnseignant = asyncHandler(async (req, res) => {
  const { error } = validateUpdateEnseignant(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const enseignant = await Enseignant.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        idUser: req.body.idUser,
        filiere: req.body.filiere,
        departement: req.body.departement
      }
    },
    { new: true }
  ).populate("idUser");

  if (enseignant) {
    res.status(200).json(enseignant);
  } else {
    res.status(404).json({ message: "Enseignant not found" });
  }
});


/**
 * @desc Delete enseignant
 * @route /api/enseignants/:id
 * @method DELETE
 * @access private
 */
module.exports.deleteEnseignant = asyncHandler(async (req, res) => {
  const enseignant = await Enseignant.findById(req.params.id);

  if (enseignant) {
    await Enseignant.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Enseignant has been deleted" });
  } else {
    res.status(404).json({ message: "Enseignant not found" });
  }
});