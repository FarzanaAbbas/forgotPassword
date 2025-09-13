// src/pages/LoginPage.js
import React, { useState } from 'react';

import axios from 'axios';
import {
  Link,
  useNavigate,
} from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate('')

  const handleLogin = async () => {
    try {
      // Send login request to backend
      const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      alert('Login successful');
      navigate('/home')
      // Redirect to homepage or dashboard after login (handle this later)
    } catch (error) {
      console.error('Login failed', error);
      alert('Failed to login');
    }
  };

  return (
    <div>
      <h2>Login</h2>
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
      <button onClick={handleLogin}>Login</button>
      <br />
         
      {/* Forgot Password Link */}
      <Link to="/forgot-password" style={{ color: 'blue' }}>
        Forgot Password?
      </Link>
    </div>
  );
}

export default Login;
