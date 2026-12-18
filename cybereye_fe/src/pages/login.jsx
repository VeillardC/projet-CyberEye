//fonctionnement de la page de connexion
//rôles autorisés : tous
//URL : /login


import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function Login() {
  //états : login, mot de passe, erreur, chargement
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  //soumission du formulaire de connexion
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await api.post('/auth/login', { login, password })
      localStorage.setItem('token', response.data.token)
      navigate('/accueil')
    } catch (err) {
      setError(err.response?.data?.message || 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed-background">
      <div className="login-container">
        <div>
          <header className="login-header">
          <h1>Cybereye</h1>
          <p style={{ marginBottom: '20px' }}>Connectez-vous pour continuer</p>
          </header>
          {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
          <form onSubmit={handleSubmit}>
            <div>
              <label>Login</label>
              <input type="text" value={login} onChange={(e) => setLogin(e.target.value)} required />
            </div>
            <div>
              <label>Mot de passe</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" disabled={loading}>
              {loading ? 'Connexion en cours...' : 'Se connecter'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}