// src/pages/RegisterPage.js
import React, { useState } from 'react';

import axios from 'axios';
import { useNavigate } from 'react-router-dom';  // Import useNavigate

function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();  // Initialize useNavigate

  const handleRegister = async () => {
    try {
      // Send POST request to backend for registration
      await axios.post('http://localhost:5000/api/auth/register', { email, password });
      alert('User registered successfully!');
      
      // After successful registration, redirect to the login page
      navigate('/login'); // Redirect to login page
    } catch (error) {
      console.error('Error during registration', error);
      alert('Registration failed!');
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <input 
        placeholder="Email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
      />
      <br />
      <input 
        type="password" 
        placeholder="Password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
      />
      <br />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default RegisterPage;
