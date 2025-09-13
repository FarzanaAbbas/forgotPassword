// src/pages/ResetPasswordPage.js
import { useState } from 'react';

import axios from 'axios';
import {
  useNavigate,
  useParams,
} from 'react-router-dom'; // Extract token from URL

function ResetPasswordPage() {
  const { token } = useParams();  // Get token from URL
  const [password, setPassword] = useState('');
  const navigate = useNavigate()

  const handleResetPassword = async () => {
    try {
      // Send POST request to backend to reset password
      await axios.post(`http://localhost:5000/api/auth/reset-password/${token}`, { password });
      alert('Password reset successful');
      navigate('/login')
    } catch (error) {
      console.error('Error resetting password', error);
      alert('Failed to reset password');
    }
  };

  return (
    <div>
      <h2>Reset Password</h2>
      <input
        type="password"
        placeholder="Enter new password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button onClick={handleResetPassword}>Reset Password</button>
    </div>
  );
}

export default ResetPasswordPage;
