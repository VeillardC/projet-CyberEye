//fonctionnement de la page d'acceuil
//rôles autorisés : tous
//URL : /accueil


import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'
import Navbar from '../components/navbar'

export default function Accueil() {
  //état : données utilisateur
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  //récupération des informations de l'utilisateur connecté au chargement
  useEffect(() => {
    //fonction interne : vérifie le token, charge l'utilisateur ou redirige vers /login
    const fetchUser = async () => {
      try {
        //récupère le token JWT stocké
        const token = localStorage.getItem('token')
        //si aucun token, redirige vers la page de connexion
        if (!token) {
          navigate('/login')
          return
        }
        //décode le payload JWT pour obtenir l'ID de l'utilisateur
        const payload = JSON.parse(atob(token.split('.')[1]))
        //appelle l'API pour récupérer les données complètes de l'utilisateur
        const response = await api.get(`/user/${payload.id}`)
        //met à jour l'état avec les données utilisateur
        setUser(response.data)
      } catch (err) {
        //en cas d'erreur (token expiré, invalide), supprime le token et redirige
        localStorage.removeItem('token')
        navigate('/login')
      }
    }
    fetchUser()
  }, [navigate])

  if (!user) return <p>chargement...</p>

  const roleNames = { 1: 'admin', 2: 'gestionnaire', 3: 'utilisateur LIO', 4: 'utilisateur' }
  const userRoleName = roleNames[user?.id_role] || 'utilisateur'
  const canAccessLIO = userRoleName === 'admin' || userRoleName === 'gestionnaire' || userRoleName === 'utilisateur LIO'

  return (
    <div className="background">
      <Navbar />
      <header className="acceuil-header">
        
        <img src="/images/logo_principal.png" alt="logo Grimoire" className="acy-icon" title="Logo ACy"/>

        <h1>CyberEye</h1>
        
      </header>

      <nav id="accueil-nav">
        <ul>
          <li><Link to="/LID/scenarios">Phishing</Link></li>
          {/*
          {canAccessLIO ? (
            <li><Link to="/LIO/scenarios">LIO</Link></li>
          ) : (
            <li><span className="nav-disabled">LIO</span></li>
          )}
          */}
          <li><Link to="/LII/scenarios">Ransomware</Link></li>

        </ul>
      </nav>

      <main className="acceuil-main">
        <div className="acceuil-intro">

          {/* titre intro */}
          <h2>Introduction de Cybereye</h2>

          {/* description */}
          <p>
            CyberEye a pour but de sensibiliser et de former la population contre des types de cyberattaques, tels que le phishing et les ransomwares.
            CyberEye est un projet d'étudiants de SIO2.
          </p>
        </div>
      </main>

      <footer>
        <br></br>
        <br></br>
        <br></br>
      </footer>
      
    </div>
  )
}