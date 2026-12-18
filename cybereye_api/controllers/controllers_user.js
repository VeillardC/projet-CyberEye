//ce programme assure une gestion sécurisée des utilisateurs, notamment via le hashage des mots de passe et la vérification de l'existence des ressources avant modification ou suppression


const pool = require('../config_db');           //charge le pool de connexion à la BDD depuis cybereye_api/config_db.js
const bcrypt = require('bcryptjs');             //bibliothèque 'bcryptjs' pour vérifier les mots de passe hashés

//recuperer tous les utilisateurs et les renvoie en JSON
exports.get_all_users = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, login, last_name, first_name, email, unit, id_role FROM user');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'erreur lors de la recuperation des utilisateurs' });
  }
};

//recuperer un utilisateur par id
exports.get_user_by_id = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, login, last_name, first_name, email, unit, id_role FROM user WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'utilisateur non trouve' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'erreur lors de la recuperation de l utilisateur' });
  }
};

//creer un utilisateur
exports.create_user = async (req, res) => {
  try {
    const { login, last_name, first_name, email, password, id_role, unit } = req.body;
    const password_hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query('INSERT INTO user (login, last_name, first_name, email, password_hash, id_role, unit) VALUES (?, ?, ?, ?, ?, ?, ?)', [login, last_name, first_name, email, password_hash, id_role, unit]);
    res.status(201).json({ id: result.insertId, message: 'utilisateur cree avec succes' });
  } catch (err) {
    res.status(500).json({ error: 'erreur lors de la creation de l utilisateur' });
  }
};

//modifier un utilisateur ou reinitialiser le mot de passe
exports.update_user = async (req, res) => {
  try {
    const { id } = req.params;
    const { login, last_name, first_name, email, id_role, unit, password } = req.body;

    //cas réinitialisation mot de passe seul
    if (password && !login) {
      const password_hash = await bcrypt.hash(password, 10);      //hash mot de passe
      const [result] = await pool.query('UPDATE user SET password_hash = ? WHERE id = ?', [password_hash, id]);
      if (result.affectedRows === 0) return res.status(404).json({ error: 'utilisateur non trouve' });
      return res.json({ message: 'mot de passe reinitialise avec succes' });
    }

    //mise a jour complète de l'utilisateur
    //interdire le changement de rôle de l'admin original
    if (id === '1' && id_role != null && id_role != 1) {
      return res.status(403).json({ message: 'il est impossible de modifier le rôle de l administrateur principal' });
    }

    //verifier qu'il reste au moins 1 admin si on retire le rôle admin
    const [currentUser] = await pool.query('SELECT id_role FROM user WHERE id = ?', [id]);
    if (currentUser.length === 0) return res.status(404).json({ error: 'utilisateur non trouve' });
    const currentRole = currentUser[0].id_role;
    if (currentRole == 1 && id_role != 1) {
      const [admins] = await pool.query('SELECT COUNT(*) as count FROM user WHERE id_role = 1 AND id != ?', [id]);
      if (admins[0].count == 0) return res.status(400).json({ message: 'il doit y avoir au moins un administrateur dans le systeme' });
    }

    if (password) {
      const password_hash = await bcrypt.hash(password, 10);      //hash mot de passe
      const query = 'UPDATE user SET login = ?, last_name = ?, first_name = ?, email = ?, id_role = ?, unit = ?, password_hash = ? WHERE id = ?';
      const values = [login, last_name, first_name, email, id_role, unit, password_hash, id];
      const [result] = await pool.query(query, values);
      if (result.affectedRows === 0) return res.status(404).json({ error: 'utilisateur non trouve' });
      return res.json({ message: 'utilisateur et mot de passe modifies avec succes' });
    } else {
      const query = 'UPDATE user SET login = ?, last_name = ?, first_name = ?, email = ?, id_role = ?, unit = ? WHERE id = ?';
      const values = [login, last_name, first_name, email, id_role, unit, id];
      const [result] = await pool.query(query, values);
      if (result.affectedRows === 0) return res.status(404).json({ error: 'utilisateur non trouve' });
      return res.json({ message: 'utilisateur modifie avec succes' });
    }
  } catch (err) {
    console.error('erreur update_user:', err.message, err.sqlState || '');
    res.status(500).json({ error: 'erreur lors de la modification de l utilisateur', details: err.message });
  }
};

//supprimer un utilisateur par son id
exports.delete_user = async (req, res) => {
  try {
    const userId = req.params.id;
    if (userId === '1') return res.status(403).json({ error: 'il est impossible de supprimer l administrateur principal' });
    const [result] = await pool.query('DELETE FROM user WHERE id = ?', [userId]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'utilisateur non trouve' });
    res.json({ message: 'utilisateur supprime avec succes' });
  } catch (err) {
    res.status(500).json({ error: 'erreur lors de la suppression de l utilisateur' });
  }
};