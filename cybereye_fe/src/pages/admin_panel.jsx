//fonctionnement du panel d'administration
//rôles autorisés : admin
//URL : /admin


import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import Navbar from '../components/navbar'
import { useNavigate } from 'react-router-dom'


export default function AdminPanel() {
  //états : liste des utilisateurs, chargement, erreur
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  //nom affiché
  const roleNames = { 1: 'admin', 2: 'gestionnaire', 3: 'utilisateur LIO', 4: 'utilisateur' }

  //charge la liste des utilisateurs depuis l'API au montage
  useEffect(() => {
    //fonction interne : appelle l'API /users
    const fetchUsers = async () => {
      try {
        const response = await api.get('/users')
        setUsers(response.data)
      } catch (err) {
        setError('Erreur lors du chargement des utilisateurs')
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  //supprime un utilisateur après confirmation
  const handleDelete = async (id) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) return
    try {
      await api.delete(`/user/${id}`)
      setUsers(users.filter(u => u.id !== id))
    } catch (err) {
      setError('Erreur lors de la suppression')
    }
  }

  if (loading) return <p>Chargement des données administratives...</p>

  return (
    <div className="background">
      <Navbar />
      <header>
        <button onClick={() => navigate(-1)} className="btn-back">Retour</button>         {/* bouton retour */}
        <br></br>        
        <h1>Panel d'administration</h1>
        <br></br>
      </header>

      <nav>
        <ul>
          <Link to="/users/add" className="btn-add">+ Ajouter un utilisateur</Link>
        </ul>
      </nav>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <main>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Login</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Test</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.login}</td>
                <td>{user.last_name || '-'}</td>
                <td>{user.first_name || '-'}</td>
                <td>{user.email}</td>
                <td>{roleNames[user.id_role] || 'inconnu'}</td>
                <td>{user.unit || '-'}</td>
                <td>
                  <Link to={`/user/${user.id}/edit`} className="btn-edit">Modifier</Link>
                  <Link to={`/user/${user.id}/reset-password`} className="btn-reset">Reset MDP</Link>
                  {user.id !== 1 && (
                    <button onClick={() => handleDelete(user.id)} className="btn-delete">Supprimer</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>

      <footer>
        <br></br>
        <br></br>
        <br></br>
      </footer>
      
    </div>
  )
}
