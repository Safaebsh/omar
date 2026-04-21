const mongoose = require("mongoose");
const Joi = require("joi");

const adminSchema = new mongoose.Schema(
  {
    idUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

// validation update admin
function validateUpdateAdmin(obj) {
  const schema = Joi.object({
    idUser: Joi.string()
  });

  return schema.validate(obj);
}

const Admin = mongoose.model("Admin", adminSchema);

module.exports = {
  Admin,
  validateUpdateAdmin
};