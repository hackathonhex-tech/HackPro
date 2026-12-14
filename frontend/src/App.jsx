import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './components/templates/MainLayout';
import HomePage from './pages/HomePage';
import HackathonPage from './pages/HackathonPage';
import CodingExamsPage from './pages/CodingExamsPage';
import ProductIncubationPage from './pages/ProductIncubationPage';
import HowItWorksPage from './pages/HowItWorksPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProfilePage from './pages/ProfilePage';
import InternshipsPage from './pages/InternshipsPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/hackathon" element={<HackathonPage />} />
            <Route path="/coding-exams" element={<CodingExamsPage />} />
            <Route path="/internships" element={<InternshipsPage />} />
            <Route path="/sadmin" element={<AdminPage />} />
            <Route path="/product-incubation" element={<ProductIncubationPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/login" element={<Navigate to="/" replace />} />
            <Route path="/signup" element={<Navigate to="/" replace />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </AuthProvider>
  );
}
