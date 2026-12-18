//contrôle l'accès aux pages selon les rôles


import { Navigate, useLocation } from 'react-router-dom'

//composant pour protéger les routes selon les rôles autorisés
const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token')
  const location = useLocation()

  //vérification de la présence du token
  console.log('token présent:', token)

  //redirection vers la page de connexion si aucun token n'est présent
  if (!token) return <Navigate to="/login" state={{ from: location }} replace />

  //décodage du payload jwt pour extraire le rôle de l'utilisateur
  const payload = JSON.parse(atob(token.split('.')[1]))
  
  //correspondance entre les id de rôle et les noms attendus
  const roleMapping = { 1: 'admin', 2: 'gestionnaire', 3: 'utilisateur LIO', 4: 'utilisateur' }
  const userRole = roleMapping[payload.role]

  //redirection si le rôle est inconnu ou non autorisé
  if (!userRole || !allowedRoles.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />
  }
  

  return children
}


export default ProtectedRoute