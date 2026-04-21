const mongoose = require("mongoose");
const Joi = require("joi");

const enseignantSchema = new mongoose.Schema(
  {
    idUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    filiere: {
      type: String,
      required: true,
      trim: true
    },

    departement: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true
  }
);


// ============================
// Validation CREATE
// ============================
function validateCreateEnseignant(obj) {
  const schema = Joi.object({
    idUser: Joi.string().required(),

    filiere: Joi.string().trim().min(2).max(100).required(),

    departement: Joi.string().trim().min(2).max(100).required()
  });

  return schema.validate(obj);
}


// ============================
// Validation UPDATE
// ============================
function validateUpdateEnseignant(obj) {
  const schema = Joi.object({
    idUser: Joi.string(),

    filiere: Joi.string().trim().min(2).max(100),

    departement: Joi.string().trim().min(2).max(100)
  });

  return schema.validate(obj);
}


const Enseignant = mongoose.model("Enseignant", enseignantSchema);

module.exports = {
  Enseignant,
  validateCreateEnseignant,
  validateUpdateEnseignant
};