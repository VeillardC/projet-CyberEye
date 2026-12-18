//fonctionnement du formulaire de modification d'un utilisateur
//rôles autorisés : admin
//URL : /user/{id}/edit


import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import Navbar from '../components/navbar'

export default function UserEdit() {
  //extrait l'ID de l'utilisateur depuis les paramètres URL
  const { id } = useParams()
  const navigate = useNavigate()
  //états : chargement initial, chargement soumission, erreur, succès
  const [loading, setLoading] = useState(true)
  const [submitLoading, setSubmitLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  //état : formulaire de modification
  const [formData, setFormData] = useState({
    login: '',
    last_name: '',
    first_name: '',
    email: '',
    id_role: '',
    unit: ''
  })

  //charge les données de l'utilisateur pour pré-remplir le formulaire
  useEffect(() => {
    //fonction interne : appelle l'API et remplit formData
    const fetchUser = async () => {
      try {
        const response = await api.get(`/user/${id}`)
        const u = response.data
        setFormData({
          login: u.login,
          last_name: u.last_name || '',
          first_name: u.first_name || '',
          email: u.email,
          id_role: u.id_role,
          unit: u.unit || ''
        })
      } catch (err) {
        setError('Impossible de charger l\'utilisateur')
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [id])

  //gère la modification d'un champ du formulaire
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  //soumet le formulaire pour modifier l'utilisateur
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // valide l'email seulement s'il est rempli
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (formData.email && !emailRegex.test(formData.email)) {
      setError('L\'adresse email n\'est pas valide')
      return
    }

    setSubmitLoading(true)

    try {
      await api.put(`/user/${id}`, {
        ...formData,
        id_role: parseInt(formData.id_role)
      })
      setSuccess('Utilisateur modifié avec succès')
      setTimeout(() => navigate('/admin'), 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la modification')
    } finally {
      setSubmitLoading(false)
    }
  }

  if (loading) return <p>Chargement en cours...</p>

  return (
    <div className="background">
      <Navbar />
      <header>
        <button onClick={() => navigate(-1)} className="btn-back">Retour</button>          
        <br></br>
        <h1>Modifier l'utilisateur</h1>
        <br></br>
      </header>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Login</label>
          <input type="text" name="login" value={formData.login} onChange={handleInputChange} required minLength={3} />
        </div>

        <div>
          <label>Nom</label>
          <input type="text" name="last_name" value={formData.last_name} onChange={handleInputChange} />
        </div>

        <div>
          <label>Prénom</label>
          <input type="text" name="first_name" value={formData.first_name} onChange={handleInputChange} />
        </div>

        <div>
          <label>Email</label>
          <input type="text" name="email" value={formData.email} onChange={handleInputChange} />
        </div>

        <div>
          <label>Rôle</label>
          {parseInt(id) === 1 ? (
            <input type="text" value="admin" disabled />
          ) : (
            <select name="id_role" value={formData.id_role} onChange={handleInputChange} required>
              <option value="">Sélectionner</option>
              <option value="1">admin</option>
              <option value="2">gestionnaire</option>
              <option value="3">utilisateur LIO</option>
              <option value="4">utilisateur</option>
            </select>
          )}
        </div>

        <div>
          <label>Unité</label>
          <input type="text" name="unit" value={formData.unit} onChange={handleInputChange} />
        </div>

        <button type="submit" disabled={submitLoading}>
          {submitLoading ? 'Modification en cours...' : 'Enregistrer les modifications'}
        </button>
      </form>

      <footer>
        <br></br>
        <br></br>
        <br></br>
      </footer>
      
    </div>
  )
}
