//ce programme configure la connexion à la base de données MySQL en utilisant un pool de connexions


require('dotenv').config();                   //charge les variables d'environnement définies dans le fichier .env
const mysql = require('mysql2/promise');      //importe la bibliothèque mysql2

//configuration de la connexion a la base de donnees
const pool = mysql.createPool({               //crée un pool de connexions réutilisables
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

//exportation du pool configuré
module.exports = pool;