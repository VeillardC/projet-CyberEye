//fonctionnement de la page de tableau de bord
//rôles autorisés : tous
//URL : /dashboard

// !! NON UTILISE !!


import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import Navbar from '../components/navbar'

export default function Dashboard() {
  //états : utilisateur, chargement
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  //récupère les informations de l'utilisateur connecté au montage
  useEffect(() => {
    //fonction interne : décode le JWT, charge les données ou redirige vers /login
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token')
        const payload = JSON.parse(atob(token.split('.')[1]))
        const response = await api.get(`/user/${payload.id}`)
        setUser(response.data)
      } catch (err) {
        localStorage.removeItem('token')
        navigate('/login')
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [navigate])

  if (loading) return <p>Chargement en cours...</p>

  return (
    <div className="background">
      <Navbar />
      <header>
        <h1>Tableau de bord</h1>
      </header>
      <main>
        <p>Bonjour {user?.first_name} {user?.last_name || ''}</p>
        <p>Email : {user?.email || 'non défini'}</p>
      </main>
    </div>
  )
}