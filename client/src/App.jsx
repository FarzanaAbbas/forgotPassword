// src/App.js
import React from 'react';

import {
  Route,
  Routes,
} from 'react-router-dom';

import ForgotPasswordPage from './pages/ForgotPassword';
import Home from './pages/Home';
import Login from './pages/Login';
import RegisterPage from './pages/RegisterPage';
import ResetPasswordPage from './pages/ResetPasswordPage';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<RegisterPage />} />
        <Route path="/login" element={<Login />} />

        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
        <Route path="/home" element={<Home />} />

      </Routes>
    </div>
  );
}

export default App;
