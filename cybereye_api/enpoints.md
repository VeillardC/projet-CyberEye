# documentation des Endpoints


## authentification
- `POST /api/auth/login`
  - description: connexion utilisateur et generation du jeton jwt
  - roles autorises: tous les connectes
  - corps: { "login": "string", "password": "string" }
  - reponse: { "token": "string", "user": { "id": int, "login": "string", "role_id": int } }

## utilisateurs
- `GET /api/users`
  - description: liste des utilisateurs (pour panel admin)
  - roles autorises: admin
  - reponse: tableau d'objets user
- `GET /api/user/{id}`
  - description: recuperation du profil utilisateur
  - roles autorises: tous les connectes
  - reponse: objet user
- `POST /api/users`
  - description: ajout d'un utilisateur
  - roles autorises: admin
  - validation: login, email, password, id_role
  - corps: { "login": "string", "email": "string", "password": "string", "id_role": int, ... }
  - reponse: { "id": int, "message": "utilisateur cree avec succes" }
- `PUT /api/user/{id}`
  - description: modification d'un utilisateur ou reinitialisation du mot de passe
  - roles autorises: admin
  - corps: { "login": "string", "password": "string (optionnel)", ... }
  - reponse: { "message": "utilisateur modifie avec succes" }
- `DELETE /api/user/{id}`
  - description: suppression d'un utilisateur
  - roles autorises: admin
  - reponse: { "message": "utilisateur supprime avec succes" }

## scenarios
- `GET /api/scenarios`
  - description: liste des scenarios avec filtres optionnels (?domain=LID&difficulty=2)
  - roles autorises: tous les connectes
  - reponse: tableau d'objets scenario avec jointures domain et type
- `GET /api/scenario/{id}`
  - description: donnees detaillees d'un scenario
  - roles autorises: tous les connectes
  - reponse: objet scenario
- `POST /api/scenarios`
  - description: ajouter un scenario avec images
  - roles autorises: gestionnaire
  - validation: name (string), difficulty (1-3), id_domain (int), id_type (int) [1]
  - corps (form-data): 
    - name: string
    - difficulty: int (1-3)
    - id_domain: int
    - id_type: int
    - full_description: string
    - tech_employes: string
    - icon: file (image)
    - topology_screenshot: file (image)
  - reponse: { "id": int, "message": "scenario cree avec succes" }
- `PUT /api/scenario/{id}`
  - description: modifier un scenario
  - roles autorises: gestionnaire
  - corps: { "name": "string", "difficulty": int, ... }
  - reponse: { "message": "scenario modifie avec succes" }
- `DELETE /api/scenario/{id}`
  - description: supprimer un scenario
  - roles autorises: gestionnaire
  - reponse: { "message": "scenario supprime avec succes" }