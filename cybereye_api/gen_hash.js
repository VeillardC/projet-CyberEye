//genere un hash de "test123"
//pour lancer: 
    //- Dans terminal vscode (ctrl+ù) :
    //cd {emplacement cybereye_api}
    //node gen_hash.js

const bcrypt = require('bcryptjs');
bcrypt.hash('test123', 10).then(hash => console.log(hash));