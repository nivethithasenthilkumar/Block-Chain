import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { Home, User, Briefcase } from 'lucide-react';
import Landing from './pages/Landing';
import WorkerDashboard from './pages/WorkerDashboard';
import EmployerDashboard from './pages/EmployerDashboard';

function App() {
  return (
    <BrowserRouter>
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>
      <div className="bg-grid"></div>

      <div className="app-container">
        {/* Sidebar */}
        <div className="sidebar glass-panel" style={{ borderTop: 'none', borderBottom: 'none', borderLeft: 'none', borderRadius: 0 }}>
          <div className="logo-badge" style={{ marginTop: '-10px', marginBottom: '20px'}}>DW</div>
          <NavLink to="/" className={({isActive}) => `sidebar-icon ${isActive ? 'active' : ''}`} title="Home">
            <Home />
          </NavLink>
          <NavLink to="/worker" className={({isActive}) => `sidebar-icon ${isActive ? 'active' : ''}`} title="Worker Dashboard">
            <User />
          </NavLink>
          <NavLink to="/employer" className={({isActive}) => `sidebar-icon ${isActive ? 'active' : ''}`} title="Employer Dashboard">
            <Briefcase />
          </NavLink>
        </div>

        {/* Content Area */}
        <div className="main-content">
          <nav className="top-bar">
            <div className="logo">
              <span className="logo-badge">DW</span>
              Digital Work ID
            </div>
            <div>
              {/* Optional Theme Toggle / Auth placeholder */}
            </div>
          </nav>
          
          <div style={{ paddingTop: '60px' }}>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/worker" element={<WorkerDashboard />} />
              <Route path="/employer" element={<EmployerDashboard />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
