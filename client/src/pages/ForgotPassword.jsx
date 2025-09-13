import { useState } from 'react';

import axios from 'axios';

function ForgotPassword() {
  const [email, setEmail] = useState('');

  const handleForgot = async () => {
    await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
    alert('If user exists, reset email sent');
  };

  return (
    <div>
      <h2>Forgot Password</h2>
      <input placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br />
      <button onClick={handleForgot}>Send Reset Link</button>
    </div>
  );
}

export default ForgotPassword;

