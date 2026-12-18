//ce programme archive les logs et erreurs 


const winston = require('winston');         //winston enregistrer les événements de l'application
const morgan = require('morgan');           //morgan intercepte les requêtes HTTP et les redirige directement vers winston

//configuration du logger winston
const logger = winston.createLogger(
{
  level: 'info',                            
  format: winston.format.combine(           //configure la structure des logs
    winston.format.timestamp(),             //ajoute un horodatage à chaque entrée
    winston.format.json()                   //formate les logs en JSON
  ),
  transports:                               //définit où les logs sont écrits
  [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),        //écrit les messages d'erreur dans logs/error.log
    new winston.transports.File({ filename: 'logs/combined.log' })                      //écrit les logs dans logs/combined.log
  ]
});

//middleware pour logger les requêtes http
const morganFormat = ':method :url :status :response-time ms';           //définit le format des logs HTTP
const requestLogger = morgan(morganFormat,                               //crée le middleware Morgan
{
  stream: { write: (message) => logger.info(message.trim()) }            //Morgan redirige sa sortie vers la méthode info du logger Winston
});

//exporte les 2 objets confirgurés
module.exports = { logger, requestLogger };