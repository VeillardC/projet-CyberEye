//ce programme est un fichier de configuration de routes dédié à l'authentification.
//il définit l'endpoint permettant aux utilisateurs de se connecter


const express = require('express');             //importe le framework express
const router = express.Router();
const controllers_auth = require('../controllers/controllers_auth');            //importe les fonctions l'authentification depuis controllers_auth.js

//route de connexion
router.post('/login', controllers_auth.login);
module.exports = router;