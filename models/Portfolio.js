const mongoose = require("mongoose");
const Joi = require("joi");

const portfolioSchema = new mongoose.Schema(
  {
    description: {
      type: String,
      trim: true,
      required: true
    },

    dateCreation: {
      type: Date,
      default: Date.now
    },

    memoireUrl: {
      type: String,
      trim: true,
      required: true
    }
  },
  {
    timestamps: true
  }
);


// validate create portfolio
function validateCreatePortfolio(obj) {
  const schema = Joi.object({
    description: Joi.string().trim().min(5).max(1000).required(),
    memoireUrl: Joi.string().trim().required()
  });

  return schema.validate(obj);
}


// validate update portfolio
function validateUpdatePortfolio(obj) {
  const schema = Joi.object({
    description: Joi.string().trim().min(5).max(1000),
    memoireUrl: Joi.string().trim()
  });

  return schema.validate(obj);
}


const Portfolio = mongoose.model("Portfolio", portfolioSchema);

module.exports = {
  Portfolio,
  validateCreatePortfolio,
  validateUpdatePortfolio
};