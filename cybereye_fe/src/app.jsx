//fichier central de routage de Cybereye
//fonctionne avec React Router pour définir les URL et les protections par rôle


import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';

//composant protégeant une route selon les rôles autorisés
import ProtectedRoute from './components/protected_route';

//pages de l'application
import Login from './pages/login';
import Dashboard from './pages/dashboard';
import AdminPanel from './pages/admin_panel';
import Unauthorized from './pages/unauthorized';
import Acceuil from './pages/acceuil';
import DomainScenarios from './pages/domain_scenarios';
import ScenarioAdd from './pages/scenario_add';
import ScenarioEdit from './pages/scenario_edit';
import ScenarioDetail from './pages/scenario_detail';
import UserAdd from './pages/user_add';
import UserEdit from './pages/user_edit';
import UserResetPassword from './pages/user_reset_password';

//wrapper forçant le re-montage du composant ScenarioDetail à chaque changement de route (nécessaire car useEffect ne se déclenche pas quand seul le paramètre :id change)
function ScenarioDetailWrapper() {
  //récupère l'objet location actuel de React Router
  const location = useLocation();
  //la clé "location.key" change à chaque navigation, forçant React à détruire et recréer le composant
  return <ScenarioDetail key={location.key} />;
}

function App() {
  return (
    //BrowserRouter active le mode historique (URL propres sans hash #)
    <BrowserRouter>
      <Routes>
        {/* route racine : redirige automatiquement vers /accueil */}
        <Route path="/" element={<Navigate to="/accueil" replace />} />

        {/* routes publiques : accessibles sans connexion */}
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* page d'accueil : accessible à tous les utilisateurs connectés (token vérifié dans le composant) */}
        <Route path="/accueil" element={<Acceuil />} />

        {/* ===== DOMAINES LID/LII : accessibles à tous les utilisateurs connectés ===== */}
        <Route path="/LID/scenarios" element={<DomainScenarios />} />
        <Route path="/LID/scenario/:id" element={<ScenarioDetailWrapper />} />

        {/* ===== DOMAINE LIO : réservé à admin, gestionnaire et utilisateur LIO ===== */}
        <Route path="/LIO/scenarios" element={
          <ProtectedRoute allowedRoles={['admin', 'gestionnaire', 'utilisateur LIO']}>
            <DomainScenarios />
          </ProtectedRoute>
        } />
        <Route path="/LIO/scenario/:id" element={
          <ProtectedRoute allowedRoles={['admin', 'gestionnaire', 'utilisateur LIO']}>
            <ScenarioDetailWrapper />
          </ProtectedRoute>
        } />

        <Route path="/LII/scenarios" element={<DomainScenarios />} />
        <Route path="/LII/scenario/:id" element={<ScenarioDetailWrapper />} />

        {/* ===== ACTIONS GESTIONNAIRE : ajout et modification de scénarios ===== */}
        <Route path="/scenarios/add" element={
          <ProtectedRoute allowedRoles={['gestionnaire']}>
            <ScenarioAdd />
          </ProtectedRoute>
        } />
        <Route path="/scenario/:id/edit" element={
          <ProtectedRoute allowedRoles={['gestionnaire']}>
            <ScenarioEdit />
          </ProtectedRoute>
        } />

        {/* ===== TABLEAU DE BORD : tous les rôles autorisés (page non utilisée) ===== */}
        <Route path="/dashboard" element={
          <ProtectedRoute allowedRoles={['admin', 'gestionnaire', 'utilisateur LIO', 'utilisateur']}>
            <Dashboard />
          </ProtectedRoute>
        } />

        {/* ===== PANEL ADMIN : réservé aux administrateurs ===== */}
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminPanel />
          </ProtectedRoute>
        } />
        {/* gestion des utilisateurs : ajout, modification, réinitialisation MDP */}
        <Route path="/users/add" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <UserAdd />
          </ProtectedRoute>
        } />
        <Route path="/user/:id/edit" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <UserEdit />
          </ProtectedRoute>
        } />
        <Route path="/user/:id/reset-password" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <UserResetPassword />
          </ProtectedRoute>
        } />

        {/* route par défaut : toute URL non reconnue redirige vers /accueil */}
        <Route path="*" element={<Navigate to="/accueil" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
