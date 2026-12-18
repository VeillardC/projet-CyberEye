//ce programme assure une authentification sécurisée en ne stockant jamais les mots de passe en clair, et en délivrant un jeton temporaire pour les sessions suivantes


const pool = require('../config_db');           //charge le pool de connexion à la BDD depuis cybereye_api/config_db.js
const bcrypt = require('bcryptjs');             //bibliothèque 'bcryptjs' pour vérifier les mots de passe hashés
const jwt = require('jsonwebtoken');            //'jsonwebtoken' génère un jeton d'authentification

//connexion utilisateur
exports.login = async (req, res) => {
  try {
    const { login, password } = req.body;
    const [users] = await pool.query('SELECT * FROM user WHERE login = ? COLLATE utf8mb4_bin', [login]);
    if (users.length === 0) return res.status(400).json({ error: 'identifiants incorrects' });
    const user = users[0];
    const valid_password = await bcrypt.compare(password, user.password_hash);          //vérifie mot de passe hash
    if (!valid_password) return res.status(400).json({ error: 'identifiants incorrects' });
    
    //generation du jeton jwt avec la cle secrete
    const token = jwt.sign({ id: user.id, role: user.id_role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, login: user.login, role_id: user.id_role } });
  } catch (err) {
    res.status(500).json({ error: 'erreur lors de la connexion' });
  }
};
