const asyncHandler = require("express-async-handler");

const {
  Projet,
  validateCreateProjet,
  validateUpdateProjet
} = require("../models/Projet");



/**
 * @desc Get all projets
 * @route /api/projets
 * @method GET
 * @access public
 */

module.exports.getAllProjets = asyncHandler(async (req, res) => {

  const { pageNumber } = req.query;
  const projetsPerPage = 2;

  const projets = await Projet.find()
    .populate("idEtudiant", "nom email")
    .populate("idEncadrant", "nom email")
    .skip((pageNumber - 1) * projetsPerPage)
    .limit(projetsPerPage);

  res.status(200).json(projets);

});



/**
 * @desc Get projet by id
 * @route /api/projets/:id
 * @method GET
 * @access public
 */

module.exports.getProjetById = asyncHandler(async (req, res) => {

  const projet = await Projet.findById(req.params.id)
    .populate("idEtudiant", "nom email")
    .populate("idEncadrant", "nom email");

  if (projet) {
    res.status(200).json(projet);
  } else {
    res.status(404).json({ message: "Projet not found" });
  }

});



/**
 * @desc Create new projet
 * @route /api/projets
 * @method POST
 * @access private
 */

module.exports.createProjet = asyncHandler(async (req, res) => {

  const { error } = validateCreateProjet(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

 const projet = await Projet.create({
  titre: req.body.titre,
  description: req.body.description,
  technologies: req.body.technologies,

  idEncadrant: req.user.id,  // 🔥 l’enseignant connecté

  statut: "EN_ATTENTE"
});

  const result = await projet.save();

  res.status(201).json(result);

});



/**
 * @desc Update projet
 * @route /api/projets/:id
 * @method PUT
 * @access private
 */

module.exports.updateProjet = asyncHandler(async (req, res) => {

  const { error } = validateUpdateProjet(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const projet = await Projet.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        titre: req.body.titre,
        description: req.body.description,
        statut: req.body.statut,
        fichier: req.body.fichier,
        technologies: req.body.technologies,
        commentaire: req.body.commentaire,
        noteFinale: req.body.noteFinale,
        idEtudiant: req.body.idEtudiant,
        idEncadrant: req.body.idEncadrant
      }
    },
    { new: true }
  );

  res.status(200).json(projet);

});



/**
 * @desc Delete projet
 * @route /api/projets/:id
 * @method DELETE
 * @access private
 */

module.exports.deleteProjet = asyncHandler(async (req, res) => {

  const projet = await Projet.findById(req.params.id);

  if (projet) {
    await Projet.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Projet has been deleted" });
  } else {
    res.status(404).json({ message: "Projet not found" });
  }

});