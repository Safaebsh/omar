const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const connectDB = require("../config/db");
const { User } = require("../models/User");
const { Admin } = require("../models/Admin");

const seedAdmin = async () => {
  try {
    await connectDB();

    const existingUser = await User.findOne({ email: "admin@gmail.com" });

    if (existingUser) {
      console.log("Admin existe déjà");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("admin12345", 10);

    const user = await User.create({
      nom: "Super Admin",
      email: "admin@gmail.com",
      motDePasse: hashedPassword,
      role: "admin"
    });

    await Admin.create({
      idUser: user._id
    });

    console.log("Admin créé avec succès");
    process.exit();
  } catch (error) {
    console.error("Erreur seed admin :", error.message);
    process.exit(1);
  }
};

seedAdmin();