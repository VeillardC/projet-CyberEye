//fonctionnement du formulaire d'ajout de scénario
//rôles autorisés : gestionnaire
//URL : /scenarios/add?domain={domain}
//NB : {domain} peut être égal à soit LID, LIO, LII


import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import Navbar from '../components/navbar'

export default function ScenarioAdd() {
  const navigate = useNavigate()
  //extrait le domaine depuis les paramètres URL (ex: ?domain=LID)
  const [searchParams] = useSearchParams()
  //états : chargement, erreur, succès
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  //ID domaine pour l'API
  const domainMap = { 'LID': '1', 'LIO': '2', 'LII': '3' }
  //ID du domaine sélectionné via l'URL
  const selectedDomain = domainMap[searchParams.get('domain')] || ''

  //état : formulaire et fichiers uploadés
  const [formData, setFormData] = useState({
    id_type: '',
    name: '',
    short_description: '',
    full_description: '',
    difficulty: '',
    tech_employes: ''
  })
  const [icon, setIcon] = useState(null)
  const [topology_screenshot, setTopologyScreenshot] = useState(null)

  //gère la modification d'un champ du formulaire
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  //soumet le formulaire pour créer un nouveau scénario
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const data = new FormData()
      data.append('id_domain', selectedDomain)
      data.append('id_type', formData.id_type)
      data.append('name', formData.name)
      data.append('short_description', formData.short_description)
      data.append('full_description', formData.full_description)
      data.append('difficulty', formData.difficulty)
      data.append('tech_employes', formData.tech_employes)
      if (icon) data.append('icon', icon)
      if (topology_screenshot) data.append('topology_screenshot', topology_screenshot)

      await api.post('/scenarios', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      setSuccess('Scénario créé avec succès')
      setTimeout(() => navigate('/accueil'), 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création du scénario')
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
          
        <h1>Ajouter un scénario {searchParams.get('domain')}</h1>

        <br></br>

      </header>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSubmit}>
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
          <label>Logo du scénario</label>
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
              <input type="radio" name="difficulty" value="1" checked={formData.difficulty === '1'} onChange={handleInputChange} required /> Débutant
            </label>
            <label style={{ fontWeight: 'normal', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <input type="radio" name="difficulty" value="2" checked={formData.difficulty === '2'} onChange={handleInputChange} /> Confirmé
            </label>
            <label style={{ fontWeight: 'normal', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <input type="radio" name="difficulty" value="3" checked={formData.difficulty === '3'} onChange={handleInputChange} /> Expert
            </label>
          </div>
        </div>

        <div>
          <label>Technos employées</label>
          <input type="text" name="tech_employes" value={formData.tech_employes} onChange={handleInputChange} />
        </div>

        <div>
          <label>Capture d'écran de la topologie</label>
          <input type="file" accept="image/*" onChange={(e) => setTopologyScreenshot(e.target.files[0])} />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Création en cours...' : 'Créer le scénario'}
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
