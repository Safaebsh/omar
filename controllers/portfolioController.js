const asyncHandler = require("express-async-handler");

const {
  Portfolio,
  validateCreatePortfolio,
  validateUpdatePortfolio
} = require("../models/Portfolio");



/**
 * @desc Get all portfolios
 * @route /api/portfolios
 * @method GET
 * @access public
 */

module.exports.getAllPortfolios = asyncHandler(async (req, res) => {

  const { pageNumber } = req.query;
  const portfoliosPerPage = 2;

  const portfolios = await Portfolio.find()
    .skip((pageNumber - 1) * portfoliosPerPage)
    .limit(portfoliosPerPage);

  res.status(200).json(portfolios);

});



/**
 * @desc Get portfolio by id
 * @route /api/portfolios/:id
 * @method GET
 * @access public
 */

module.exports.getPortfolioById = asyncHandler(async (req, res) => {

  const portfolio = await Portfolio.findById(req.params.id);

  if (portfolio) {
    res.status(200).json(portfolio);
  } else {
    res.status(404).json({ message: "Portfolio not found" });
  }

});



/**
 * @desc Create new portfolio
 * @route /api/portfolios
 * @method POST
 * @access private
 */

module.exports.createPortfolio = asyncHandler(async (req, res) => {

  const { error } = validateCreatePortfolio(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const portfolio = new Portfolio({
    description: req.body.description,
    memoireUrl: req.body.memoireUrl
  });

  const result = await portfolio.save();

  res.status(201).json(result);

});



/**
 * @desc Update portfolio
 * @route /api/portfolios/:id
 * @method PUT
 * @access private
 */

module.exports.updatePortfolio = asyncHandler(async (req, res) => {

  const { error } = validateUpdatePortfolio(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const portfolio = await Portfolio.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        description: req.body.description,
        memoireUrl: req.body.memoireUrl
      }
    },
    { new: true }
  );

  res.status(200).json(portfolio);

});



/**
 * @desc Delete portfolio
 * @route /api/portfolios/:id
 * @method DELETE
 * @access private
 */

module.exports.deletePortfolio = asyncHandler(async (req, res) => {

  const portfolio = await Portfolio.findById(req.params.id);

  if (portfolio) {
    await Portfolio.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Portfolio has been deleted" });
  } else {
    res.status(404).json({ message: "Portfolio not found" });
  }

});