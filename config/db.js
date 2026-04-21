// On importe la bibliothèque mongoose (outil pour travailler avec MongoDB)
const mongoose = require("mongoose");

// On crée une fonction pour connecter la base de données
// async = fonction qui peut attendre (await)
const connectDB = async () => {
  try {
    // On essaie de se connecter à MongoDB
    // await = attendre que la connexion soit faite
    // process.env.MONGO_URI = lien de connexion stocké dans .env
    await mongoose.connect(process.env.MONGO_URI);

    // Si la connexion réussit, on affiche ce message
    console.log("MongoDB connecté");

  } catch (error) {
    // Si il y a une erreur, on entre ici

    // Afficher le message d'erreur
    console.error("Erreur MongoDB :", error.message);

    // Arrêter le serveur (1 = erreur)
    process.exit(1);
  }
};

// On exporte la fonction pour pouvoir l'utiliser dans un autre fichier (ex: server.js)
module.exports = connectDB;