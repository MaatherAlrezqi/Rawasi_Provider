import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProviderDashboard from './pages/ProviderDashboard';
import ProviderDashboards from './pages/ProviderDashboards'; // Renamed from ProviderProjects
import ProviderRequests from './pages/ProviderRequests';
import ProviderMessages from './pages/ProviderMessages';
import ProviderReports from './pages/ProviderReports';
import ProviderProfile from './pages/ProviderProfile';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Provider Routes */}
        <Route path="/provider/dashboard" element={<ProviderDashboard />} />
        <Route path="/provider/dashboards" element={<ProviderDashboards />} />
        <Route path="/provider/requests" element={<ProviderRequests />} />
        <Route path="/provider/messages" element={<ProviderMessages />} />
        <Route path="/provider/reports" element={<ProviderReports />} />
        <Route path="/provider/profile" element={<ProviderProfile />} />

        {/* Legacy route redirect - for backward compatibility */}
        <Route path="/provider/projects" element={<Navigate to="/provider/dashboards" replace />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
