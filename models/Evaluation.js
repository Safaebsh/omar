const mongoose = require("mongoose");
const Joi = require("joi");

const evaluationSchema = new mongoose.Schema(
  {
    note: {
      type: Number
    },

    commentaire: {
      type: String,
      trim: true
    },

    dateEvaluation: {
      type: Date,
      default: Date.now
    },

    idUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    idEnseignant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true // createdat updated at
  }
);



// validate create evaluation
function validateCreateEvaluation(obj) {
  const schema = Joi.object({
    note: Joi.number().min(0).max(20).required(),
    commentaire: Joi.string().trim().min(3).max(1000).required(),
    idUser: Joi.string().required(),
    idEnseignant: Joi.string().required()
  });

  return schema.validate(obj);
}



// validate update evaluation
function validateUpdateEvaluation(obj) {
  const schema = Joi.object({
    note: Joi.number().min(0).max(20),
    commentaire: Joi.string().trim().min(3).max(1000)
  });

  return schema.validate(obj);
}


const Evaluation = mongoose.model("Evaluation", evaluationSchema);

module.exports = {
  Evaluation,
  validateCreateEvaluation,
  validateUpdateEvaluation
};