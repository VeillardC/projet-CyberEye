//ce programme définit des règles de validation pour les données reçues par l'API


//importation body depuis la bibliothèque express-validator, pour définir ce qui est attendu
//importation validationResult depuis la bibliothèque express-validator, pour vérifier si les règles ont été respectées
const { body, validationResult } = require('express-validator');


//definition des regles de validation pour les scenarios
exports.validate_scenario = [
  body('name').trim().isString().withMessage('le nom doit etre une chaine de caracteres'),
  body('difficulty').isNumeric().toInt().withMessage('la difficulte doit etre un entier entre 1 et 3').isIn([1, 2, 3]),
  body('id_domain').isNumeric().toInt().withMessage('l identifiant du domaine doit etre un entier'),
  body('id_type').isNumeric().toInt().withMessage('l identifiant du type doit etre un entier'),
  //middleware pour gerer les erreurs de validation
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];


//definition des regles de validation pour les utilisateurs
exports.validate_user = [
  body('login').isString().isLength({ min: 3 }).withMessage('le login doit contenir au moins 3 caracteres'),
  body('email').isEmail().withMessage('l adresse email n est pas valide'),
  body('password').isString().isLength({ min: 6 }).withMessage('le mot de passe doit contenir au moins 6 caracteres'),
  body('id_role').isInt().withMessage('l identifiant du role doit etre un entier'),
  //middleware pour gerer les erreurs de validation
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];