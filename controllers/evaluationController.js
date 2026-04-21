const asyncHandler = require("express-async-handler");

const {
  Evaluation,
  validateCreateEvaluation,
  validateUpdateEvaluation
} = require("../models/Evaluation");



/**
 * @desc Get all evaluations
 * @route /api/evaluations
 * @method GET
 * @access public
 */

module.exports.getAllEvaluations = asyncHandler(async (req, res) => {

  const { pageNumber } = req.query;
  const evaluationsPerPage = 2;

  const evaluations = await Evaluation.find()
    .populate("idUser", "nom email")
    .populate("idEnseignant", "nom email")
    .skip((pageNumber - 1) * evaluationsPerPage)
    .limit(evaluationsPerPage);

  res.status(200).json(evaluations);

});



/**
 * @desc Get evaluation by id
 * @route /api/evaluations/:id
 * @method GET
 * @access public
 */

module.exports.getEvaluationById = asyncHandler(async (req, res) => {

  const evaluation = await Evaluation.findById(req.params.id)
    .populate("idUser", "nom email")
    .populate("idEnseignant", "nom email");

  if (evaluation) {
    res.status(200).json(evaluation);
  } else {
    res.status(404).json({ message: "Evaluation not found" });
  }

});



/**
 * @desc Create new evaluation
 * @route /api/evaluations
 * @method POST
 * @access private
 */

module.exports.createEvaluation = asyncHandler(async (req, res) => {

  const { error } = validateCreateEvaluation(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const evaluation = new Evaluation({
    note: req.body.note,
    commentaire: req.body.commentaire,
    idUser: req.body.idUser,
    idEnseignant: req.body.idEnseignant
  });

  const result = await evaluation.save();

  res.status(201).json(result);

});



/**
 * @desc Update evaluation
 * @route /api/evaluations/:id
 * @method PUT
 * @access private
 */

module.exports.updateEvaluation = asyncHandler(async (req, res) => {

  const { error } = validateUpdateEvaluation(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const evaluation = await Evaluation.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        note: req.body.note,
        commentaire: req.body.commentaire
      }
    },
    { new: true }
  );

  res.status(200).json(evaluation);

});



/**
 * @desc Delete evaluation
 * @route /api/evaluations/:id
 * @method DELETE
 * @access private
 */

module.exports.deleteEvaluation = asyncHandler(async (req, res) => {

  const evaluation = await Evaluation.findById(req.params.id);

  if (evaluation) {
    await Evaluation.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Evaluation has been deleted" });
  } else {
    res.status(404).json({ message: "Evaluation not found" });
  }

});