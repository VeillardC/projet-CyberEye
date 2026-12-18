//ce programme gère le contrôle d'accès basé sur les rôles


//verification des roles autorises
const verify_roles = (roles_autorises) => {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'utilisateur non authentifie' });
    //recuperation du role de l'utilisateur depuis le jeton
    const role_utilisateur = req.user.role;
    //verification si le role est dans la liste autorisee
    if (!roles_autorises.includes(role_utilisateur)) {
      return res.status(403).json({ error: 'acces interdit, role insuffisant' });
    }
    next();
  };
};

//exportation de la fonction
module.exports = verify_roles;