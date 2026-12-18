//fonctionnement de la page d'interdiction d'accès
//rôles autorisés : tous
//URL : /unauthorized
//NB : cette page s’affiche si l’utilisateur n’a pas les droits d’accès (ex : un gestionnaire qui met l’URL du panel admin)


import { Link } from 'react-router-dom'

export default function Unauthorized() {
  //composant statique : affiche un message d'interdiction et un lien retour vers l'accueil
  return (
    <div className="login-container">
      <div>
        <h1>Accès non autorisé</h1>
        <p>Vous n'avez pas les permissions nécessaires pour accéder à cette page</p>
        <br />
        <Link to="/accueil">Retour à l'accueil</Link>
      </div>
    </div>
  )
}