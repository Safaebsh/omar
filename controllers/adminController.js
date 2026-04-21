const asyncHandler = require("express-async-handler");

const {
  Admin,
  validateCreateAdmin,
  validateUpdateAdmin
} = require("../models/Admin");


/**
 * @desc Get all admins
 * @route /api/admins
 * @method GET
 * @access public
 */
module.exports.getAllAdmins = asyncHandler(async (req, res) => {
  const admins = await Admin.find().populate("idUser");

  res.status(200).json(admins);
});


/**
 * @desc Get admin by id
 * @route /api/admins/:id
 * @method GET
 * @access public
 */
module.exports.getAdminById = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.params.id).populate("idUser");

  if (admin) {
    res.status(200).json(admin);
  } else {
    res.status(404).json({ message: "Admin not found" });
  }
});



/**
 * @desc Update admin
 * @route /api/admins/:id
 * @method PUT
 * @access private
 */
module.exports.updateAdmin = asyncHandler(async (req, res) => {
  const { error } = validateUpdateAdmin(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const admin = await Admin.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        idUser: req.body.idUser
      }
    },
    { new: true }
  ).populate("idUser");

  if (admin) {
    res.status(200).json(admin);
  } else {
    res.status(404).json({ message: "Admin not found" });
  }
});


/**
 * @desc Delete admin
 * @route /api/admins/:id
 * @method DELETE
 * @access private
 */
module.exports.deleteAdmin = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.params.id);

  if (admin) {
    await Admin.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Admin has been deleted" });
  } else {
    res.status(404).json({ message: "Admin not found" });
  }
});