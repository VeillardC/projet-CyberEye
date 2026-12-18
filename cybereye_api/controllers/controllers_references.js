//ce programme est responsable de la récupération des données de référence (rôles, domaines, types) depuis la BDD


//charge le pool de connexion à la BDD depuis cybereye_api/config_db.js
const pool = require('../config_db');

//recupère tous les roles et renvoie au format JSON
exports.get_roles = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM role');        //exécute requête SQL pour récupérer tous les rôles
    res.json(rows);
  } //erreur déclenche réponse 500 (HTTP 500 = Internal server error : indique problème technique qui empêche de traiter la requête)
    catch (err) {
    res.status(500).json({ error: 'erreur lors de la recuperation des roles' });
  }
};

//recupère tous les domaines et renvoie au format JSON
exports.get_domains = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM domain');      //exécute requête SQL pour récupérer tous les domaines
    res.json(rows);
  } //erreur déclenche réponse 500
    catch (err) {
    res.status(500).json({ error: 'erreur lors de la recuperation des domaines' });
  }
};

//recupère tous les types et renvoie au format JSON
exports.get_types = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM type');        //exécute requête SQL pour récupérer tous les types
    res.json(rows);
  } //erreur déclenche réponse 500
    catch (err) {
    res.status(500).json({ error: 'erreur lors de la recuperation des types' });
  }
};