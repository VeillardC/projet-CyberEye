//fonctionnement de la liste des scénarios LID/LIO/LII
//rôles autorisés : tous (sauf utilisateur basique si {domain} = LIO)
//URL : /{domain}/scenarios
//NB : {domain} sera égal à soit LID, LIO, LII


import { useState, useEffect } from 'react'
import { Link, useSearchParams, useNavigate, useLocation } from 'react-router-dom'
import api from '../services/api'
import Navbar from '../components/navbar'
import CodeText from '../components/code_text'

export default function DomainScenarios() {
  //extrait le domaine (LID/LIO/LII) depuis l'URL
  const location = useLocation()
  const domain = location.pathname.split('/')[1]
  //états : liste des scénarios, chargement, filtres, navigation
  const [scenarios, setScenarios] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  //filtre actif depuis les paramètres URL
  const currentFilter = searchParams.get('filter') || 'TOUS'

  //chemin image pour les types d'entraînement
  const typeImages = {
    1: '/images/GIC-N1.png',
    2: '/images/GIC-N2.png',
    3: '/images/GIC-N3.png',
    4: '/images/IN.png',
    5: '/images/SOC.png',
    6: '/images/L2I.png',
    7: '/images/LIO_Tac.png'
  }

  //chemin image pour les niveaux de difficulté
  const difficultyImages = {
    1: '/images/N1.png',
    2: '/images/N2.png',
    3: '/images/N3.png'
  }

  //texte tooltip pour les niveaux de difficulté
  const difficultyNames = {
    1: 'Difficulté : Débutant',
    2: 'Difficulté : Confirmé',
    3: 'Difficulté : Expert'
  }

  //texte tooltip pour les types d'entraînement
  const typeNames = {
    1: 'Type d\'entrainement : GIC N1',
    2: 'Type d\'entrainement : GIC N2',
    3: 'Type d\'entrainement : GIC N3',
    4: 'Type d\'entrainement : IN',
    5: 'Type d\'entrainement : SOC',
    6: 'Type d\'entrainement : LII',
    7: 'Type d\'entrainement : LIO TACT'
  }

  //charge les scénarios du domaine au montage du composant
  useEffect(() => {
    //fonction interne : appelle l'API avec le filtre domaine
    const fetchScenarios = async () => {
      try {
        const response = await api.get(`/scenarios?domain=${domain}`)
        setScenarios(response.data)
      } catch (err) {
        console.error(`erreur chargement scénarios ${domain}:`, err)
      } finally {
        setLoading(false)
      }
    }
    fetchScenarios()
  }, [domain])

  //filtre la liste des scénarios selon le type sélectionné
  const filteredScenarios = currentFilter === 'TOUS'
    ? scenarios
    : scenarios.filter(scenario => scenario.id_type === parseInt(currentFilter))

  //gère le changement de filtre de type
  const handleFilterChange = (typeId) => {
    if (typeId === 'TOUS') {
      setSearchParams({})
    } else {
      setSearchParams({ filter: typeId })
    }
  }

  //vérifie si l'utilisateur connecté a le rôle gestionnaire (role === 2)
  const token = localStorage.getItem('token')
  const isGestionnaire = token && (() => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      return payload.role === 2
    } catch { return false }
  })()

  //supprime un scénario après confirmation
  const handleDelete = async (id) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce scénario ?')) return
    try {
      await api.delete(`/scenario/${id}`)
      setScenarios(scenarios.filter(s => s.id !== id))
    } catch (err) {
      console.error('Erreur lors de la suppression')
    }
  }

  return (
    <div className="background">
      <Navbar />
      <header>
        <Link to="/accueil"><button className="btn-back">Retour</button></Link>
        <br></br>
        <h1>Recherche de scénarios cyber</h1>
        <br></br>
      </header>

      {/* filtres */}
      {/*
      <nav>
        <ul>
          <li><button className={currentFilter === 'TOUS' ? 'active' : ''} onClick={() => handleFilterChange('TOUS')}>TOUS</button></li>
          <li><button className={currentFilter === '1' ? 'active' : ''} onClick={() => handleFilterChange('1')}>GIC N1</button></li>
          <li><button className={currentFilter === '2' ? 'active' : ''} onClick={() => handleFilterChange('2')}>GIC N2</button></li>
          <li><button className={currentFilter === '3' ? 'active' : ''} onClick={() => handleFilterChange('3')}>GIC N3</button></li>
          <li><button className={currentFilter === '4' ? 'active' : ''} onClick={() => handleFilterChange('4')}>IN</button></li>
          <li><button className={currentFilter === '5' ? 'active' : ''} onClick={() => handleFilterChange('5')}>SOC</button></li>
          <li><button className={currentFilter === '6' ? 'active' : ''} onClick={() => handleFilterChange('6')}>LII</button></li>
          <li><button className={currentFilter === '7' ? 'active' : ''} onClick={() => handleFilterChange('7')}>LIO TACT</button></li>
        </ul>
      </nav>
      */}

      <main>
        {loading ? <p>chargement des scénarios...</p> : (
          <div className="scenario-list">
            {filteredScenarios.map((scenario) => (
              <div key={scenario.id} className="scenario-card">
                <div className="card-btn-gestionnaire">
                  {isGestionnaire && (
                    <Link to={`/scenario/${scenario.id}/edit`} className="btn-edit">Modifier</Link>
                  )}
                  {isGestionnaire && (
                    <button onClick={() => handleDelete(scenario.id)} className="btn-delete">Supprimer</button>
                  )}
                </div>
                
                {/* 1ère division */}
                <div className="scenario-card-row">
                  <div className="scenario-card-title">
                    <img src={difficultyImages[scenario.difficulty]} alt="difficulte" className="card-difficulty" title={difficultyNames[scenario.difficulty]} />
                    <img src={`http://localhost:3000/${scenario.icon}`} alt="logo scenario" className="card-icon" title={scenario.name} />
                    <img src={typeImages[scenario.id_type]} alt="type" className="card-type" title={typeNames[scenario.id_type]} />
                    <h3 onClick={() => navigate(`/${domain}/scenario/${scenario.id}`)} style={{cursor: 'pointer', color: 'var(--accent)' }}>{scenario.name}</h3>
                  </div>
                </div>

                {/* 2ème division */}
                <div className="scenario-card-desc">
                  <strong>Présentation :</strong> <CodeText text={scenario.short_description} />
                </div>

                {/* 3ème division */}
                {/*
                <div className="scenario-card-tech">
                  <strong>Technos employés :</strong> <CodeText text={scenario.tech_employes} />
                </div>
                */}
              </div>
            ))}
          </div>
        )}
      </main>

      <footer>
        <br></br>
        <br></br>
        <br></br>
      </footer>
    </div>
  )
}
