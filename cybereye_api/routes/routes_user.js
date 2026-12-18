//ce programme est un fichier de configuration de routes dédié à la gestion des utilisateurs.
//il définit les endpoints pour lister, créer, modifier et supprimer des utilisateurs, en appliquant des restrictions de rôle strictes


const express = require('express');                                                 //importe le framework express
const router = express.Router();                                                    //crée une instance de routeur
const verify_token = require('../middleware/auth_middleware');                      //importe le middleware d'authentification JWT
const verify_roles = require('../middleware/middleware_role');                      //importe le middleware de vérification des rôles
const controllers_user = require('../controllers/controllers_user');                //importe les fonctions de contrôle liées aux utilisateurs


//toutes les routes necessitent une authentification
router.use(verify_token);

//liste de tous les utilisateurs (admin uniquement)
router.get('/users', verify_roles([1]), controllers_user.get_all_users);
//profil d'un utilisateur unique
router.get('/user/:id', controllers_user.get_user_by_id);

//ajout d'un utilisateur (admin uniquement)
router.post('/users', verify_roles([1]), controllers_user.create_user);
//modification ou reinitialisation mot de passe (admin uniquement)
router.put('/user/:id', verify_roles([1]), controllers_user.update_user);
//suppression (admin uniquement)
router.delete('/user/:id', verify_roles([1]), controllers_user.delete_user);

//exportation du routeur configuré
module.exports = router;