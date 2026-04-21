
// Core
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// DB
const connectDB = require("./config/db");

// Middlewares
const logger = require("./middlewares/logger");
const { notFound, errorHandler } = require("./middlewares/errors");

// Routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const projectRoutes = require("./routes/projectRoutes");
const evaluationRoutes = require("./routes/evaluationRoutes");
const portfolioRoutes = require("./routes/portfolioRoutes");
const statsRoutes = require("./routes/statsRoutes");
const etudiantRoutes = require("./routes/etudiantRoutes");
const enseignantRoutes = require("./routes/enseignantRoutes");
const adminRoutes = require("./routes/adminRoutes");

console.log("authRoutes chargé :", authRoutes);
// ============================
// CONFIGURATION
// ============================

// Charger variables d’environnement
dotenv.config();

// Connexion à MongoDB
connectDB();

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.send("API backend fonctionne 🚀");
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/projets", projectRoutes);
app.use("/api/evaluations", evaluationRoutes);
app.use("/api/portfolios", portfolioRoutes);
app.use("/api/statistiques", statsRoutes);
app.use("/api/etudiants", etudiantRoutes);
app.use("/api/enseignants", enseignantRoutes);
app.use("/api/admins", adminRoutes);

// 🔥 TEST OBLIGATOIRE
router.get("/api/omar", (req, res) => {
  console.log("TEST ROUTE HIT"); // important
  res.send("auth route OK");
});
// ============================
// GESTION DES ERREURS
// ============================

// Route non trouvée
app.use(notFound);

// Gestion erreurs globale
app.use(errorHandler);


// ============================
// LANCEMENT SERVEUR
// ============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur le port ${PORT}`);
});