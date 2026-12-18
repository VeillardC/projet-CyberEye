//fonctionnement de la page détaillée d'un scénario
//rôles autorisés : tous
//URL : /{domain}/scenario/{id}
//NB : {domain} peut être égal à soit LID, LIO, LII
//   : {id} représente l'id du scénario


import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../services/api'
import Navbar from '../components/navbar'
import CodeText from '../components/code_text'

export default function ScenarioDetail() {
  console.log('ScenarioDetail MONTÉ')
  //extrait l'ID du scénario depuis les paramètres URL
  const { id } = useParams()
  const navigate = useNavigate()
  //états : scénario, chargement, erreur
  const [scenario, setScenario] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  //vérifie si l'utilisateur connecté a le rôle gestionnaire (role === 2)
  const token = localStorage.getItem('token')
  const isGestionnaire = token && (() => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      return payload.role === 2
    } catch { return false }
  })()

  //supprime le scénario actuel après confirmation, puis retourne à la page précédente
  const handleDelete = async () => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce scénario ?')) return
    try {
      await api.delete(`/scenario/${id}`)
      navigate(-1)
    } catch (err) {
      setError('Erreur lors de la suppression')
    }
  }

  //affichage des images : type d'entrainement
  const typeImages = {
    1: '/images/GIC-N1.png',
    2: '/images/GIC-N2.png',
    3: '/images/GIC-N3.png',
    4: '/images/IN.png',
    5: '/images/SOC.png',
    6: '/images/L2I.png',
    7: '/images/LIO_Tac.png'
  }

  //affichage des images : difficulté
  const difficultyImages = {
    1: '/images/N1.png',
    2: '/images/N2.png',
    3: '/images/N3.png'
  }

  //affichage survole souris : difficulté
  const difficultyNames = {
    1: 'Difficulté : Débutant',
    2: 'Difficulté : Confirmé',
    3: 'Difficulté : Expert'
  }

  //affichage survol souris : type d'entrainement
  const typeNames = {
    1: 'Type d\'entrainement : GIC N1',
    2: 'Type d\'entrainement : GIC N2',
    3: 'Type d\'entrainement : GIC N3',
    4: 'Type d\'entrainement : IN',
    5: 'Type d\'entrainement : SOC',
    6: 'Type d\'entrainement : LII',
    7: 'Type d\'entrainement : LIO TACT'
  }

  //charge les données du scénario depuis l'API au montage et quand l'ID change
  useEffect(() => {
    console.log('ScenarioDetail - id:', id)
    //fonction interne : appelle l'API pour récupérer le scénario par ID
    const fetchScenario = async () => {
      try {
        const response = await api.get(`/scenario/${id}`)
        console.log('ScenarioDetail - response:', response.data)
        setScenario(response.data)
      } catch (err) {
        console.error('ScenarioDetail - error:', err)
        setError('Impossible de charger le scénario')
      } finally {
        setLoading(false)
      }
    }
    fetchScenario()
  }, [id])

  if (loading) return <p>Chargement en cours...</p>
  if (error) return <p>{error}</p>
  if (!scenario) return <p>Scénario non trouvé</p>

  return (
    <div className="background">
      <Navbar />
      <header>
        <button onClick={() => navigate(-1)} className="detail-btn-back">Retour</button>
        <br></br>

        <div className="detail-btn-gestionnaire">
          {isGestionnaire && (
            <Link to={`/scenario/${scenario.id}/edit`} className="btn-edit">Modifier</Link>
          )}
          {isGestionnaire && (
            <button onClick={handleDelete} className="btn-delete">Supprimer</button>
          )}
        </div>

        <div className="header-title-row">
          <img src={difficultyImages[scenario.difficulty]} alt="difficulté" width="40" className="detail-difficulty-icon" title={difficultyNames[scenario.difficulty]} />
          <h1>{scenario.name}</h1>
          <img src={typeImages[scenario.id_type]} alt="type" width="40" className="detail-type-icon" title={typeNames[scenario.id_type]} />
        </div>
      </header>
      <main className="scenario-detail">

        <img src={`http://localhost:3000/${scenario.icon}`} alt="logo scenario" className="detail-scenario-icon" title={scenario.name} />

        <div className="detail-description">
          <h2>Description détaillée</h2>
          <p><CodeText text={scenario.full_description || 'Aucune description détaillée disponible'} /></p>
        </div>
        {/*
        <div className="detail-tech">
          <h2>Technos employées</h2>
          <p><CodeText text={scenario.tech_employes || 'Aucune information disponible'} /></p>
        </div>
        
        <div className="detail-topology">
          <h2>Capture d'écran de la topologie utilisée</h2>
          {scenario.topology_screenshot && (
            <img src={`http://localhost:3000/${scenario.topology_screenshot}`} alt="topologie" className="screenshot-topology" />
          )}
        </div>
        */}
      </main>

      <footer>
        <br></br>
        <br></br>
        <br></br>
      </footer>
      
    </div>
  )
}
