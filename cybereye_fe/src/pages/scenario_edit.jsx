//fonctionnement du formulaire de modification d'un scénario
//rôles autorisés : gestionnaire
//URL : /scenario/{id}/edit
//NB : {id} représente l'id du scénario


import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import Navbar from '../components/navbar'

export default function ScenarioEdit() {
  //extrait l'ID du scénario depuis les paramètres URL
  const { id } = useParams()
  const navigate = useNavigate()
  //états : chargement initial, chargement soumission, erreur, succès
  const [loading, setLoading] = useState(true)
  const [submitLoading, setSubmitLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  //état : formulaire et fichiers uploadés
  const [formData, setFormData] = useState({
    id_domain: '',
    id_type: '',
    name: '',
    short_description: '',
    full_description: '',
    difficulty: '',
    tech_employes: ''
  })
  const [icon, setIcon] = useState(null)
  const [topology_screenshot, setTopologyScreenshot] = useState(null)

  //charge les données du scénario pour préremplir le formulaire
  useEffect(() => {
    //fonction interne : appelle l'API et remplit formData
    const fetchScenario = async () => {
      try {
        const response = await api.get(`/scenario/${id}`)
        const s = response.data
        setFormData({
          id_domain: s.id_domain,
          id_type: s.id_type,
          name: s.name,
          short_description: s.short_description || '',
          full_description: s.full_description || '',
          difficulty: s.difficulty,
          tech_employes: s.tech_employes || ''
        })
      } catch (err) {
        console.error('erreur chargement scénario:', err)
        setError('Impossible de charger le scénario')
      } finally {
        setLoading(false)
      }
    }
    fetchScenario()
  }, [id])

  //gère la modification d'un champ du formulaire
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  //soumet le formulaire pour modifier le scénario
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setSubmitLoading(true)

    try {
      const data = new FormData()
      data.append('id_domain', formData.id_domain)
      data.append('id_type', formData.id_type)
      data.append('name', formData.name)
      data.append('short_description', formData.short_description)
      data.append('full_description', formData.full_description)
      data.append('difficulty', formData.difficulty)
      data.append('tech_employes', formData.tech_employes)
      if (icon) data.append('icon', icon)
      if (topology_screenshot) data.append('topology_screenshot', topology_screenshot)

      await api.put(`/scenario/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      setSuccess('Scénario modifié avec succès')
      setTimeout(() => navigate('/accueil'), 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la modification du scénario')
    } finally {
      setSubmitLoading(false)
    }
  }

  if (loading) return <p>Chargement en cours...</p>

  return (
    <div className="background">
      <Navbar />
      <header>

        {/* bouton retour */}
        <button onClick={() => navigate(-1)} className="btn-back">Retour</button>   

        <br></br>

        {/* titre */}       
        <h1>Modifier le scénario</h1>
        
        <br></br>

      </header>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Domaine d'entraînement</label>
          <select name="id_domain" value={formData.id_domain} onChange={handleInputChange} required>
            <option value="">Sélectionner</option>
            <option value="1">LID</option>
            <option value="2">LIO</option>
            <option value="3">LII</option>
          </select>
        </div>

        <div>
          <label>Type d'entraînement</label>
          <select name="id_type" value={formData.id_type} onChange={handleInputChange} required>
            <option value="">Sélectionner</option>
            <option value="1">GIC N1</option>
            <option value="2">GIC N2</option>
            <option value="3">GIC N3</option>
            <option value="4">IN</option>
            <option value="5">SOC</option>
            <option value="6">LII</option>
            <option value="7">LIO TACT</option>
          </select>
        </div>

        <div>
          <label>Nom du scénario</label>
          <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
        </div>

        <div>
          <label>Logo du scénario (nouveau fichier)</label>
          <input type="file" accept="image/*" onChange={(e) => setIcon(e.target.files[0])} />
        </div>

        <div>
          <label>Description courte</label>
          <textarea name="short_description" value={formData.short_description} onChange={handleInputChange} rows="3" />
        </div>

        <div>
          <label>Description complète</label>
          <textarea name="full_description" value={formData.full_description} onChange={handleInputChange} rows="6" />
        </div>

        <div>
          <label>Difficulté</label>
          <div style={{ display: 'flex', gap: '16px', marginTop: '4px' }}>
            <label style={{ fontWeight: 'normal', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <input type="radio" name="difficulty" value="1" checked={String(formData.difficulty) === '1'} onChange={handleInputChange} required /> Débutant
            </label>
            <label style={{ fontWeight: 'normal', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <input type="radio" name="difficulty" value="2" checked={String(formData.difficulty) === '2'} onChange={handleInputChange} /> Confirmé
            </label>
            <label style={{ fontWeight: 'normal', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <input type="radio" name="difficulty" value="3" checked={String(formData.difficulty) === '3'} onChange={handleInputChange} /> Expert
            </label>
          </div>
        </div>

        <div>
          <label>Technos employées</label>
          <input type="text" name="tech_employes" value={formData.tech_employes} onChange={handleInputChange} />
        </div>

        <div>
          <label>Capture d'écran de la topologie (nouveau fichier)</label>
          <input type="file" accept="image/*" onChange={(e) => setTopologyScreenshot(e.target.files[0])} />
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
