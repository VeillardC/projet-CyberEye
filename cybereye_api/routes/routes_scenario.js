//ce programme est un fichier de configuration de routes pour la gestion complète des scénarios (création, lecture, mise à jour, suppression).
//il définit les endpoints accessibles, les sécurise par authentification et restreint certaines actions à des rôles spécifiques


const express = require('express');                                                 //importe le framework express
const router = express.Router();                                                    //crée une instance de routeur
const verify_token = require('../middleware/auth_middleware');                      //importe le middleware d'authentification JWT
const verify_roles = require('../middleware/middleware_role');                      //importe le middleware de vérification des rôles
const { validate_scenario } = require('../middleware/validation_middleware');       //importe les règles de validation des données de scénario
const controllers_scenario = require('../controllers/controllers_scenario');        //importe les fonctions de contrôle des scénarios
const upload = require('../middleware/upload_middleware');                          //importe le middleware de gestion des fichiers


router.use(verify_token);                   //applique l'authentification à toutes les routes de ce fichier

//liste des scenarios avec filtres
router.get('/scenarios', controllers_scenario.get_all_scenarios);
//detail d'un scenario
router.get('/scenario/:id', controllers_scenario.get_scenario_by_id);

//creation (gestionnaire uniquement)
router.post('/scenarios', verify_roles([2]), upload, validate_scenario, controllers_scenario.create_scenario);

//modification (gestionnaire uniquement)
router.put('/scenario/:id', verify_roles([2]), upload, validate_scenario, controllers_scenario.update_scenario);

//suppression (gestionnaire uniquement)
router.delete('/scenario/:id', verify_roles([2]), controllers_scenario.delete_scenario);

//exportation du routeur configuré
module.exports = router;