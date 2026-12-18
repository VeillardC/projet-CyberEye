//ce programme configure un middleware de gestion de téléchargement de fichiers à l'aide de la bibliothèque multer


const multer = require('multer');         //importe multer
const path = require('path');             //permet de manipuler les chemins d'accès et extraire les extensions de fichiers

//configuration du stockage avec renommage automatique
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

//configuration pour accepter les deux champs
const upload = multer({ storage: storage }).fields([
  { name: 'icon', maxCount: 1 },
  { name: 'topology_screenshot', maxCount: 1 }
]);

//exportation de la fonction
module.exports = upload;