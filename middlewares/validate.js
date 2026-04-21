// Fonction qui prend un schema Joi en paramètre
const validate = (schema) => {

  // Middleware Express (req, res, next)
  return (req, res, next) => {

    // On valide les données envoyées (req.body)
    const { error } = schema.validate(req.body, {

      // abortEarly: false → afficher toutes les erreurs (pas seulement la première)
      abortEarly: false
    });

    // Si il y a une erreur
    if (error) {

      // On retourne une réponse erreur (400 = mauvaise requête)
      return res.status(400).json({

        // Message général
        message: "Erreurs de validation",

        // Liste des erreurs (on transforme chaque erreur en message)
        errors: error.details.map((err) => err.message)
      });
    }

    // Si tout est correct → passer à la suite (controller)
    next();
  };
};

// Exporter la fonction pour l'utiliser dans les routes
module.exports = validate;