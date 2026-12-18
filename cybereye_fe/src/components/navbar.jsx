//fonctionnement du navbar (menu principal) de Cybereye


import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function Navbar() {
  //navigation et états : utilisateur, dropdown profil, dropdown ajout
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [showDropdown, setShowDropdown] = useState(false)
  const [showAddDropdown, setShowAddDropdown] = useState(false)

  //récupère le token JWT stocké en local
  const token = localStorage.getItem('token')

  //extrait le rôle de l'utilisateur depuis le payload JWT
  const getUserRole = () => {
    try {
      //si aucun token, retourne null
      if (!token) return null
      //décode la partie payload du JWT (2ème segment)
      const payload = JSON.parse(atob(token.split('.')[1]))
      //retourne l'ID du rôle
      return payload.role
    } catch { return null }
  }

  //extrait l'ID de l'utilisateur depuis le payload JWT
  const getUserId = () => {
    try {
      //si aucun token, retourne null
      if (!token) return null
      //décode la partie payload du JWT
      const payload = JSON.parse(atob(token.split('.')[1]))
      //retourne l'ID de l'utilisateur
      return payload.id
    } catch { return null }
  }

  //convertit un ID de rôle en nom lisible
  const getRoleName = (roleId) => {
    //nom affiché
    const roleMapping = { 1: 'admin', 2: 'gestionnaire', 3: 'utilisateur LIO', 4: 'utilisateur' }
    return roleMapping[roleId] || ''
  }

  //charge les données complètes de l'utilisateur au montage
  useEffect(() => {
    //fonction interne : utilise l'ID JWT pour appeler l'API
    const fetchUser = async () => {
      try {
        //récupère l'ID depuis le token
        const id = getUserId()
        //si un ID est présent, charge les données utilisateur
        if (id) {
          const response = await api.get(`/user/${id}`)
          //met à jour l'état avec les données complètes
          setUser(response.data)
        }
      } catch (err) {
        console.error('Erreur chargement utilisateur:', err)
      }
    }
    fetchUser()
  }, [])

  //détermine le rôle et les permissions de l'utilisateur
  const userRole = getUserRole()
  const isGestionnaire = userRole === 2
  const isAdmin = userRole === 1

  //déconnecte l'utilisateur en supprimant le token et en redirigeant vers /login
  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  //bascule l'affichage du dropdown avec les informations du profil utilisateur
  const toggleDropdown = () => {
    setShowDropdown(!showDropdown)
  }

  //si aucun token, ne rend rien (le navbar n'apparaît pas)
  if (!token) return null

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/accueil" className="navbar-brand">Cybereye</Link>
        {user && (
          <div className="navbar-user-dropdown">
            <span className="navbar-user" onClick={toggleDropdown} style={{ cursor: 'pointer' }}>
              {user.first_name} {user.last_name}
            </span>
            {showDropdown && (
              <div className="navbar-user-info">
                <p><strong>Nom :</strong> {user.last_name}</p>
                <p><strong>Prénom :</strong> {user.first_name}</p>
                <p><strong>Email :</strong> {user.email}</p>
                <p><strong>Rôle :</strong> {getRoleName(user.id_role)}</p>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="navbar-right">

        {/* bouton ajouter utilisateur (gestionnaire) */}
        {isGestionnaire && (
          <div className="navbar-admin">
            <div className="navbar-add-dropdown" style={{ position: 'relative' }}>
              <button onClick={() => setShowAddDropdown(!showAddDropdown)} className="btn-add">+ Ajouter un scénario</button>

              {/* sélection du domaine d'entrainement */}
              {showAddDropdown && (
                <div className="navbar-add-menu">
                  <Link to="/scenarios/add?domain=LID" className="navbar-add-link" onClick={() => setShowAddDropdown(false)}>Phishing</Link>
                  {/* <Link to="/scenarios/add?domain=LIO" className="navbar-add-link" onClick={() => setShowAddDropdown(false)}>LIO</Link>*/}
                  <Link to="/scenarios/add?domain=LII" className="navbar-add-link" onClick={() => setShowAddDropdown(false)}>Ransom</Link>
                </div>
              )}
              
            </div>
          </div>
        )}

        {/* bouton panel admin */}
        {isAdmin && (
          <Link to="/admin" className="btn-panel-admin">Panel Admin</Link>
        )}

        {/* bouton acceuil */}
        <Link to="/accueil" className="btn-menu">Accueil</Link>

        {/* bouton déconnexion */}
        <button onClick={handleLogout} className="btn-menu">Déconnexion</button>

      </div>
    </nav>
  )
}
