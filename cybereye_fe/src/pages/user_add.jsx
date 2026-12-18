//fonctionnement du formulaire d'ajout d'utilisateur
//rôles autorisés : admin
//URL : /users/add


import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import Navbar from '../components/navbar'

export default function UserAdd() {
  const navigate = useNavigate()
  //états : chargement, erreur
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  //état : formulaire d'ajout
  const [formData, setFormData] = useState({
    login: '',
    last_name: '',
    first_name: '',
    email: '',
    password: '',
    id_role: '',
    unit: ''
  })

  //gère la modification d'un champ du formulaire
  const handleInputChange = (e) => {
    const { name, value } = e.target
    //désactive l'autocomplete du navigateur pour les champs sensibles
    e.target.removeAttribute('autocomplete')
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  //soumet le formulaire pour créer un nouvel utilisateur
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // valide l'email seulement s'il est rempli
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (formData.email && !emailRegex.test(formData.email)) {
      setError('L\'adresse email n\'est pas valide')
      return
    }

    setLoading(true)

    try {
      await api.post('/users', {
        ...formData,
        id_role: parseInt(formData.id_role)
      })
      navigate('/admin')
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création de l\'utilisateur')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="background">
      <Navbar />
      <header>

        <button onClick={() => navigate(-1)} className="btn-back">Retour</button>    

        <br></br>      

        <h1>Ajouter un utilisateur</h1>

        <br></br>

      </header>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit} autoComplete="off">
        <div>
          <label>Login</label>
          <input type="text" name="login" value={formData.login} onChange={handleInputChange} required minLength={3} autoComplete="off" />
        </div>

        <div>
          <label>Nom</label>
          <input type="text" name="last_name" value={formData.last_name} onChange={handleInputChange} autoComplete="off" />
        </div>

        <div>
          <label>Prénom</label>
          <input type="text" name="first_name" value={formData.first_name} onChange={handleInputChange} autoComplete="off" />
        </div>

        <div>
          <label>Email</label>
          <input type="text" name="email" value={formData.email} onChange={handleInputChange} autoComplete="off" />
        </div>

        <div>
          <label>Mot de passe</label>
          <input type="password" name="password" value={formData.password} onChange={handleInputChange} required minLength={6} autoComplete="new-password" />
        </div>

        <div>
          <label>Rôle</label>
          <select name="id_role" value={formData.id_role} onChange={handleInputChange} required>
            <option value="">Sélectionner</option>
            <option value="1">admin</option>
            <option value="2">gestionnaire</option>
            <option value="3">utilisateur LIO</option>
            <option value="4">utilisateur</option>
          </select>
        </div>

        <div>
          <label>Unité</label>
          <input type="text" name="unit" value={formData.unit} onChange={handleInputChange} />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Création en cours...' : 'Créer l\'utilisateur'}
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
