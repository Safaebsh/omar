const mongoose = require("mongoose");
const Joi = require("joi");

const etudiantSchema = new mongoose.Schema(
  {
    idUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    niveau: {
      type: String,
      required: true,
      trim: true
    },

    specialite: {
      type: String,
      required: true,
      trim: true
    },

    competences: {
      type: [String],
      default: []
    },

    description: {
      type: String,
      trim: true
    },

    note: {
      type: Number
    }
  },
  {
    timestamps: true
  }
);


// ============================
// Validation CREATE
// ============================
function validateCreateEtudiant(obj) {
  const schema = Joi.object({
    idUser: Joi.string().required(),

    niveau: Joi.string().trim().min(2).max(100).required(),

    specialite: Joi.string().trim().min(2).max(100).required(),

    competences: Joi.array().items(Joi.string().trim()),

    description: Joi.string().trim().allow(""),

    note: Joi.number().min(0).max(20) // note sur 20
  });

  return schema.validate(obj);
}


// ============================
// Validation UPDATE
// ============================
function validateUpdateEtudiant(obj) {
  const schema = Joi.object({
    idUser: Joi.string(),

    niveau: Joi.string().trim().min(2).max(100),

    specialite: Joi.string().trim().min(2).max(100),

    competences: Joi.array().items(Joi.string().trim()),

    description: Joi.string().trim().allow(""),

    note: Joi.number().min(0).max(20)
  });

  return schema.validate(obj);
}


const Etudiant = mongoose.model("Etudiant", etudiantSchema);

module.exports = {
  Etudiant,
  validateCreateEtudiant,
  validateUpdateEtudiant
};