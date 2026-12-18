//ce programme vérifie l'authenticité des jetons JWT


//importation de la bibliothéque jsonwebtoken pour vérifier jetons
const jwt = require('jsonwebtoken');

//verification du jeton jwt
const verify_token = (req, res, next) => {
  const token = req.header('x-auth-token');                                                   //récupère le jeton d'authentification nommé "x-auth-token"
  if (!token) return res.status(401).json({ error: 'acces refuse, aucun jeton fourni' });     //vérifie si jeton est manquant
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);         //vérifie la signature du jeton à l'aide de JWT_SECRET
    req.user = decoded;                                                //attache les infos décodées à l'objet req
    next();
  } catch (err) {
    res.status(400).json({ error: 'jeton invalide' });
  }
};

//exportation de la fonction pour qu'elle puisse être importée et utilisée dans les fichiers route
module.exports = verify_token;