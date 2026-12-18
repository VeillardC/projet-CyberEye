//ce programme gère l'ensemble des méthodes HTTP (GET, POST, PUT, DELETE) pour les scénarios


const pool = require('../config_db');
const fs = require('fs');
const path = require('path');

//recuperer tous les scenarios avec filtres dynamiques (GET)
exports.get_all_scenarios = async (req, res) => {
  try {
    const { domain, difficulty, type } = req.query;
    let query = `
      SELECT s.*, d.name as domain_name, t.name as type_name
      FROM scenario s
      JOIN domain d ON s.id_domain = d.id_domain
      JOIN type t ON s.id_type = t.id_type
      WHERE 1=1
    `;
    const params = [];
    if (domain) { query += ' AND d.name = ?'; params.push(domain); }
    if (difficulty) { query += ' AND s.difficulty = ?'; params.push(difficulty); }
    if (type) { query += ' AND t.name = ?'; params.push(type); }
    
    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'erreur lors de la recuperation des scenarios' });
  }
};

//creer un nouveau scenario (POST)
exports.create_scenario = async (req, res) => {
  try {
    const { name, difficulty, id_domain, id_type, short_description, full_description, tech_employes } = req.body;
    
    //recuperation des chemins des images uploadées (form-data)
    //si aucune image n'est uploadée, utilise les placeholders par défaut
    const icon = req.files && req.files['icon'] ? req.files['icon'][0].path : 'uploads/placeholder_icon.png';
    const topology_screenshot = req.files && req.files['topology_screenshot'] ? req.files['topology_screenshot'][0].path : 'uploads/placeholder_topology.png';

    const [result] = await pool.query(
      'INSERT INTO scenario (name, difficulty, id_domain, id_type, short_description, full_description, tech_employes, icon, topology_screenshot) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [name, difficulty, id_domain, id_type, short_description, full_description, tech_employes, icon, topology_screenshot]
    );
    
    res.status(201).json({ id: result.insertId, message: 'scenario cree avec succes' });
  } catch (err) {
    res.status(500).json({ error: 'erreur lors de la creation du scenario' });
  }
};

//modifier un scenario existant (PUT)
exports.update_scenario = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, difficulty, id_domain, id_type, short_description, full_description, tech_employes } = req.body;

    //recuperation des donnees existantes pour obtenir les anciens chemins
    const [existing] = await pool.query('SELECT icon, topology_screenshot FROM scenario WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ error: 'scenario non trouve' });

    const oldIcon = existing[0].icon;
    const oldScreenshot = existing[0].topology_screenshot;

    //recuperation des nouveaux chemins si des fichiers ont ete uploades via form-data
    const newIcon = req.files && req.files['icon'] ? req.files['icon'][0].path : oldIcon;
    const newScreenshot = req.files && req.files['topology_screenshot'] ? req.files['topology_screenshot'][0].path : oldScreenshot;

    const query = `
      UPDATE scenario
      SET name = ?, difficulty = ?, id_domain = ?, id_type = ?, short_description = ?, full_description = ?, tech_employes = ?, icon = ?, topology_screenshot = ?
      WHERE id = ?
    `;
    const values = [name, difficulty, id_domain, id_type, short_description, full_description, tech_employes, newIcon, newScreenshot, id];
    await pool.query(query, values);

    //suppression des anciennes images si elles ont ete remplacees
    const placeholderIcon = 'uploads/placeholder_icon.png';
    const placeholderTopology = 'uploads/placeholder_topology.png';
    if (req.files && req.files['icon'] && oldIcon && oldIcon !== placeholderIcon) {
      try { fs.unlinkSync(path.resolve(oldIcon)); } catch (_) {}
    }
    if (req.files && req.files['topology_screenshot'] && oldScreenshot && oldScreenshot !== placeholderTopology) {
      try { fs.unlinkSync(path.resolve(oldScreenshot)); } catch (_) {}
    }

    res.json({ message: 'scenario modifie avec succes' });
  } catch (err) {
    res.status(500).json({ error: 'erreur lors de la modification du scenario' });
  }
};

//supprimer un scenario (DELETE)
exports.delete_scenario = async (req, res) => {
  try {
    const { id } = req.params;

    //recuperer les chemins des images avant suppression
    const [existing] = await pool.query('SELECT icon, topology_screenshot FROM scenario WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ error: 'scenario non trouve' });

    const placeholderIcon = 'uploads/placeholder_icon.png';
    const placeholderTopology = 'uploads/placeholder_topology.png';

    //supprimer les fichiers images associes (sauf les placeholders)
    if (existing[0].icon && existing[0].icon !== placeholderIcon) {
      try { fs.unlinkSync(path.resolve(existing[0].icon)); } catch (_) {}
    }
    if (existing[0].topology_screenshot && existing[0].topology_screenshot !== placeholderTopology) {
      try { fs.unlinkSync(path.resolve(existing[0].topology_screenshot)); } catch (_) {}
    }

    await pool.query('DELETE FROM scenario WHERE id = ?', [id]);
    res.json({ message: 'scenario supprime avec succes' });
  } catch (err) {
    res.status(500).json({ error: 'erreur lors de la suppression du scenario' });
  }
};

//recuperer un scenario par id (GET)
exports.get_scenario_by_id = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT s.*, d.name as domain_name, t.name as type_name
      FROM scenario s
      JOIN domain d ON s.id_domain = d.id_domain
      JOIN type t ON s.id_type = t.id_type
      WHERE s.id = ?
    `, [req.params.id]);
    
    if (rows.length === 0) return res.status(404).json({ error: 'scenario non trouve' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'erreur lors de la recuperation du scenario' });
  }
};

module.exports = exports;