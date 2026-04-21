const asyncHandler = require("express-async-handler");

const {
  Statistique,
  validateCreateStatistique,
  validateUpdateStatistique
} = require("../models/Statistique");



/**
 * @desc Get all statistiques
 * @route /api/statistiques
 * @method GET
 * @access public
 */

module.exports.getAllStatistiques = asyncHandler(async (req, res) => {

  const statistiques = await Statistique.find();

  res.status(200).json(statistiques);

});



/**
 * @desc Get statistique by id
 * @route /api/statistiques/:id
 * @method GET
 * @access public
 */

module.exports.getStatistiqueById = asyncHandler(async (req, res) => {

  const statistique = await Statistique.findById(req.params.id);

  if (statistique) {
    res.status(200).json(statistique);
  } else {
    res.status(404).json({ message: "Statistique not found" });
  }

});



/**
 * @desc Create statistique
 * @route /api/statistiques
 * @method POST
 * @access private
 */

module.exports.createStatistique = asyncHandler(async (req, res) => {

  const { error } = validateCreateStatistique(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const statistique = new Statistique({
    nombreProjets: req.body.nombreProjets,
    nombreUtilisateurs: req.body.nombreUtilisateurs,
    nombreEtudiants: req.body.nombreEtudiants,
    nombreEnseignants: req.body.nombreEnseignants
  });

  const result = await statistique.save();

  res.status(201).json(result);

});



/**
 * @desc Update statistique
 * @route /api/statistiques/:id
 * @method PUT
 * @access private
 */

module.exports.updateStatistique = asyncHandler(async (req, res) => {

  const { error } = validateUpdateStatistique(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const statistique = await Statistique.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        nombreProjets: req.body.nombreProjets,
        nombreUtilisateurs: req.body.nombreUtilisateurs,
        nombreEtudiants: req.body.nombreEtudiants,
        nombreEnseignants: req.body.nombreEnseignants
      }
    },
    { new: true }
  );

  res.status(200).json(statistique);

});



/**
 * @desc Delete statistique
 * @route /api/statistiques/:id
 * @method DELETE
 * @access private
 */

module.exports.deleteStatistique = asyncHandler(async (req, res) => {

  const statistique = await Statistique.findById(req.params.id);

  if (statistique) {
    await Statistique.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Statistique has been deleted" });
  } else {
    res.status(404).json({ message: "Statistique not found" });
  }

});