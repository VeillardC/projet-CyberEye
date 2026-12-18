//ce programme est le fichier principal de démarrage d'Express.
//il configure le serveur, charge les middlewares, monte les routes et démarre l'écoute des requêtes


require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const { requestLogger, logger } = require('./middleware/logger_middleware');
const routes_auth = require('./routes/routes_auth');
const routes_scenario = require('./routes/routes_scenario');
const routes_user = require('./routes/routes_user');
const routes_references = require('./routes/routes_references');

const app = express();

//configuration pour servir les fichiers du dossier uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

//configuration pour servir les fichiers du dossier public (images, placeholders)
app.use('/', express.static(path.join(__dirname, 'public')));

//configuration CORS
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'x-auth-token'],
  credentials: true
};
app.use(cors(corsOptions));

//middleware de logging et parsing
app.use(requestLogger);
app.use(express.json());

//url endpoints
app.use('/api/auth', routes_auth);
app.use('/api', routes_scenario);
app.use('/api', routes_user);
app.use('/api', routes_references);

//gestion des erreurs globales
app.use((err, req, res, next) => {
  logger.error(`erreur inattendue: ${err.message}`);
  res.status(500).json({ error: 'erreur interne du serveur' });
});

//démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`serveur démarré sur le port ${PORT}`);
});