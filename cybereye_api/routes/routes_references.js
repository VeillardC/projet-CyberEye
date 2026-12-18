//ce programme est un fichier de configuration de routes dédié à la gestion des données de référence (rôles, domaines, types).
//il définit les endpoints pour récupérer ces informations


const express = require('express');                                                     //importe le framework express
const router = express.Router();                                                        //crée une instance de routeur pour définir les routes
const verify_token = require('../middleware/auth_middleware');                          //importe le middleware d'authentification qui vérifie la validité des jetons JWT
const controllers_references = require('../controllers/controllers_references');        //importe les fonctions de contrôle liées aux données de référence

//toutes les routes necessitent une authentification
router.use(verify_token);

//routes publiques pour les references
router.get('/roles', controllers_references.get_roles);
router.get('/domains', controllers_references.get_domains);
router.get('/types', controllers_references.get_types);

//exportation du routeur configuré pour qu'il puisse être monté dans le fichier principal de l'application
module.exports = router;