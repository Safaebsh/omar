// Importer mongoose (pour MongoDB)
const mongoose = require("mongoose");

// Importer Joi (pour valider les données)
const Joi = require("joi");


// ============================
// Création du schéma Projet
// ============================

const projetSchema = new mongoose.Schema(
  {
    // Titre du projet
    titre: {
      type: String,      // texte
      required: true,    // obligatoire
      trim: true         // supprimer les espaces
    },

    // Description du projet
    description: {
      type: String,
      required: true,
      trim: true
    },

    // Date de dépôt du projet
    dateDepot: {
      type: Date,        // type date
      default: Date.now  // date actuelle automatiquement
    },

    // Statut du projet
    statut: {
      type: String,
      enum: ["EN_ATTENTE", "VALIDE", "REFUSE", "ARCHIVE"], // valeurs autorisées
      default: "EN_ATTENTE" // valeur par défaut
    },

    // Fichier (ex: PDF du projet)
    fichier: {
      type: String,
      trim: true
    },

    // Technologies utilisées (tableau)
    technologies: {
      type: [String],    // liste de textes
      default: []
    },

    // Commentaire de l'encadrant
   commentaire: {
  type: String,
  default: ""
},

    // Note finale du projet
noteFinale: {
  type: Number,
  // required: true
},

    // ID de l'étudiant (relation avec User)
    idEtudiant: {
      type: mongoose.Schema.Types.ObjectId, // clé étrangère
      ref: "User", // référence au modèle User
      required: null
    },

    // ID de l'encadrant (relation avec User)
    idEncadrant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true // MongoDB ajoute automatiquement 2 champs createdAt et updatedAt 
  }
);


// ============================
// Validation création projet
// ============================

function validateCreateProjet(obj) {
  const schema = Joi.object({

    // titre obligatoire (min 3 caractères)
    titre: Joi.string().trim().min(3).max(200).required(),

    // description obligatoire (min 10 caractères)
    description: Joi.string().trim().min(10).max(2000).required(),

    // statut doit être dans la liste
    statut: Joi.string().valid("EN_ATTENTE", "VALIDE", "REFUSE", "ARCHIVE"),

    // fichier peut être vide ou null
    fichier: Joi.string().trim().allow("", null),

    // tableau de technologies
    technologies: Joi.array().items(Joi.string().trim()),

    // commentaire optionnel
    commentaire: Joi.string().trim().max(1000).allow("", null),

    // note entre 0 et 20
    noteFinale: Joi.number().min(0).max(20).allow(null),

    // id étudiant obligatoire
    idEtudiant: Joi.string().required(),

    // id encadrant optionnel
    idEncadrant: Joi.string().allow("", null)
  });

  // retourner résultat validation
  return schema.validate(obj);
}


// ============================
// Validation modification projet
// ============================

function validateUpdateProjet(obj) {
  const schema = Joi.object({

    // ici tout est optionnel (update)
    titre: Joi.string().trim().min(3).max(200),

    description: Joi.string().trim().min(10).max(2000),

    statut: Joi.string().valid("EN_ATTENTE", "VALIDE", "REFUSE", "ARCHIVE"),

    fichier: Joi.string().trim().allow("", null),

    technologies: Joi.array().items(Joi.string().trim()),

    commentaire: Joi.string().trim().max(1000).allow("", null),

    noteFinale: Joi.number().min(0).max(20).allow(null),

    idEtudiant: Joi.string(),

    idEncadrant: Joi.string().allow("", null)
  });

  return schema.validate(obj);
}


// ============================
// Création du modèle Projet
// ============================

// Transformer le schema en modèle
const Projet = mongoose.model("Projet", projetSchema);


// ============================
// Export
// ============================

// Exporter pour l'utiliser ailleurs
module.exports = {
  Projet,
  validateCreateProjet,
  validateUpdateProjet
};