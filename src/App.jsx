// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Context Providers
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { SearchProvider } from "./contexts/SearchContext";

// Layouts
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Chatbot from './pages/Chatbot';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated } = useAuth();
    return isAuthenticated ? children : <Navigate to="/login" />;
};

// Public Route Component (Redirect jika sudah login)
const PublicRoute = ({ children }) => {
    const { isAuthenticated } = useAuth();
    return !isAuthenticated ? children : <Navigate to="/dashboard" />;
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Public Routes - tanpa layout dashboard */}
                    <Route path="/login" element={
                        <PublicRoute>
                            <AuthLayout>
                                <Login />
                            </AuthLayout>
                        </PublicRoute>
                    } />
                    
                    <Route path="/register" element={
                        <PublicRoute>
                            <AuthLayout>
                                <Register />
                            </AuthLayout>
                        </PublicRoute>
                    } />

                    {/* Protected Routes - dengan layout dashboard */}
                    <Route path="/dashboard" element={
                        <ProtectedRoute>
                            <SearchProvider>
                                <DashboardLayout>
                                    <Dashboard />
                                </DashboardLayout>
                            </SearchProvider>
                        </ProtectedRoute>
                    } />

                    <Route path="/projects" element={
                        <ProtectedRoute>
                            <SearchProvider>
                            <DashboardLayout>
                                <Projects />
                            </DashboardLayout>
                            </SearchProvider>
                        </ProtectedRoute>
                    } />
                    
                    <Route path="/chatbot" element={
                        <ProtectedRoute>
                            <DashboardLayout>
                                <Chatbot />
                            </DashboardLayout>
                        </ProtectedRoute>
                    } />

                    {/* Default route */}
                    <Route path="/" element={<Navigate to="/dashboard" />} />
                    
                    {/* 404 route */}
                    <Route path="*" element={<div>404 - Page Not Found</div>} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;