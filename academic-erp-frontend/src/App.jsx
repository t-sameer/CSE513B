import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import api from './services/api';

import Login from './pages/Login.jsx';
import OAuthRedirect from './pages/OAuthRedirect.jsx';
import DomainList from './pages/DomainList.jsx';
import DomainForm from './pages/DomainForm.jsx';
import ViewStudents from './pages/ViewStudents.jsx';

// Navbar Component handles Logout logic
const Navbar = ({ user }) => {
    const navigate = useNavigate();
    const location = useLocation();

    // Hide Navbar on Login and Redirect pages
    if (location.pathname === '/login' || location.pathname === '/oauth/redirect' || location.pathname === '/') {
        return null;
    }

    const handleLogout = async () => {
        try {
            await api.post('/auth/signout');
        } catch (error) {
            console.error('Logout failed', error);
        } finally {
            // Force Redirect to Login
            navigate('/login', { replace: true });
        }
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom mb-4">
            <div className="container">
                <span className="navbar-brand h1 mb-0">Academic ERP</span>
                <div className="d-flex">
                    <div className="nav-item dropdown">
                        <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <i className="bi bi-person-circle me-2"></i>{`Welcome, ${user?.firstName || 'User'}`}
                        </a>
                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                            <li><a className="dropdown-item" href="#" onClick={handleLogout}>Logout</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
};

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Navbar user={user} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/oauth/redirect" element={<OAuthRedirect setUser={setUser} />} />
          
          <Route path="/domains" element={<DomainList />} />
          <Route path="/domains/add" element={<DomainForm />} />
          <Route path="/domains/edit/:id" element={<DomainForm />} />
          <Route path="/domains/:id/students" element={<ViewStudents />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;