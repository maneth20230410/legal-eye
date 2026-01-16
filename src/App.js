// src/App.jsx
// Main application component that sets up routing and global providers
// Includes AuthProvider for authentication state management
// Wraps all routes with ToastContainer for notifications

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';



// Context
import { AuthProvider } from './context/AuthContext';

// Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import LawyerListPage from './pages/LawyerListPage';
import LawyerDetailPage from './pages/LawyerDetailPage';
import ClientDashboardPage from './pages/ClientDashboardPage';
import LawyerDashboardPage from './pages/LawyerDashboardPage';
import BookingPage from './pages/BookingPage';
import LegalInfoPage from './pages/LegalInfoPage';
import NotFound from './pages/NotFound';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/lawyers" element={<LawyerListPage />} />
              <Route path="/lawyers/:id" element={<LawyerDetailPage />} />
              <Route path="/legal-info" element={<LegalInfoPage />} />
              
              {/* Protected Routes */}
              <Route 
                path="/client/dashboard" 
                element={
                  <ProtectedRoute role="client">
                    <ClientDashboardPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/lawyer/dashboard" 
                element={
                  <ProtectedRoute role="lawyer">
                    <LawyerDashboardPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/booking/:lawyerId" 
                element={
                  <ProtectedRoute role="client">
                    <BookingPage />
                  </ProtectedRoute>
                } 
              />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <ToastContainer 
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;