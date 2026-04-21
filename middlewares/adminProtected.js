const jwt = require("jsonwebtoken");

function adminProtected(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Aucun token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Admin seulement" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Token invalide" });
  }
}

module.exports = adminProtected;