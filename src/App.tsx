import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import AdminDashboard from './pages/Admin';
import ClientPortal from './pages/ClientPortal';
import ContentCreationPage from './pages/ContentCreation';
import Dashboard from './pages/Dashboard';
import LoginPage from './pages/Login';
import PortfolioPage from './pages/Portfolio';
import VideoGalleryPage from './pages/VideoGallery';

// Resets viewport to top on page navigation
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/client-portal" element={<ClientPortal />} />
        <Route path="/content-creation" element={<ContentCreationPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/video-gallery" element={<VideoGalleryPage />} />
      </Routes>
    </Router>
  );
}
