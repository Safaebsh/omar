const mongoose = require("mongoose");
const Joi = require("joi");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },

    motDePasse: {
      type: String,
      required: true,
      trim: true
    },

    role: {
      type: String,
      enum: ["admin", "enseignant", "etudiant"],
      required: true
    },

    dateCreation: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// generate token
userSchema.methods.generateToken = function () {
  return jwt.sign(
    { id: this._id, role: this.role },
    process.env.JWT_SECRET_KEY,
    { expiresIn: "7d" }
  );
};

const User = mongoose.model("User", userSchema);

// validation register
function validateRegisterUser(obj) {
  const schema = Joi.object({
    nom: Joi.string().trim().required(),

    email: Joi.string().trim().email().required(),

    motDePasse: Joi.string().min(6).required(),

    role: Joi.string()
      .valid("admin", "enseignant", "etudiant")
      .required(),

    niveau: Joi.string().trim(),
    specialite: Joi.string().trim(),
    competences: Joi.array().items(Joi.string()),
    description: Joi.string().allow(""),

    filiere: Joi.string().trim(),
    departement: Joi.string().trim(),

    note: Joi.number()
  });

  return schema.validate(obj);
}

// validation login
function validateLoginUser(obj) {
  const schema = Joi.object({
    email: Joi.string().trim().email().required(),
    motDePasse: Joi.string().required()
  });

  return schema.validate(obj);
}

// validation update user
function validateUpdateUser(obj) {
  const schema = Joi.object({
    nom: Joi.string().trim(),
    email: Joi.string().trim().email(),
    role: Joi.string().valid("admin", "enseignant", "etudiant")
  });

  return schema.validate(obj);
}

// validation change password
function validateChangePassword(obj) {
  const schema = Joi.object({
    motDePasse: Joi.string().min(6).required()
  });

  return schema.validate(obj);
}

module.exports = {
  User,
  validateRegisterUser,
  validateLoginUser,
  validateUpdateUser,
  validateChangePassword
};