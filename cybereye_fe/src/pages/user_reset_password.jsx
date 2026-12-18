//fonctionnement de la page de réinitialisation de mot de passe
//rôles autorisés : admin
//URL : /user/{id}/reset-password
//NB : c’est la seul page de Cybereye où on peut modifier le mot de passe 


import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import Navbar from '../components/navbar'

export default function UserResetPassword() {

  //extrait l'ID de l'utilisateur depuis les paramètres URL
  const { id } = useParams()
  const navigate = useNavigate()
  
  //états : chargement, erreur, succès, mots de passe
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  //soumet le formulaire pour réinitialiser le mot de passe
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas')
      return
    }

    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères')
      return
    }

    setLoading(true)

    try {
      await api.put(`/user/${id}`, { password })
      setSuccess('Mot de passe réinitialisé avec succès')
      setTimeout(() => navigate('/admin'), 1500)
    } catch (err) {
      const status = err.response?.status
      const data = err.response?.data
      console.error('ERREUR RESET MDP:', { status, data, message: err.message })
      const msg = data?.details || data?.error || data?.message || err.message || 'Erreur lors de la réinitialisation'
      setError(`Erreur ${status || '?'}: ${msg}`)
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
        <h1>Réinitialiser le mot de passe</h1>
        <br></br>

      </header>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSubmit} autoComplete="off">
        <div>
          <label>Nouveau mot de passe</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete="new-password" />
        </div>

        <div>
          <label>Confirmer le mot de passe</label>
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required minLength={6} autoComplete="new-password" />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Réinitialisation en cours...' : 'Réinitialiser le mot de passe'}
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
