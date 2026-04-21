const mongoose = require("mongoose");
const Joi = require("joi");

const statistiqueSchema = new mongoose.Schema(
  {
    nombreProjets: {
      type: Number,
      default: 0
    },

    nombreUtilisateurs: {
      type: Number,
      default: 0
    },

    nombreEtudiants: {
      type: Number,
      default: 0
    },

    nombreEnseignants: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);


// validate create statistique
function validateCreateStatistique(obj) {
  const schema = Joi.object({
    nombreProjets: Joi.number().min(0),
    nombreUtilisateurs: Joi.number().min(0),
    nombreEtudiants: Joi.number().min(0),
    nombreEnseignants: Joi.number().min(0)
  });

  return schema.validate(obj);
}


// validate update statistique
function validateUpdateStatistique(obj) {
  const schema = Joi.object({
    nombreProjets: Joi.number().min(0),
    nombreUtilisateurs: Joi.number().min(0),
    nombreEtudiants: Joi.number().min(0),
    nombreEnseignants: Joi.number().min(0)
  });

  return schema.validate(obj);
}


const Statistique = mongoose.model("Statistique", statistiqueSchema);

module.exports = {
  Statistique,
  validateCreateStatistique,
  validateUpdateStatistique
};