import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from './api';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function handleLogin() {
    if (!email || !password) {
      setMessage('Please fill all the fields');
      return;
    }
    try {
      const response = await API.post('/login', { email, password });
      setMessage(response.data.message);
      if (response.data.message === 'Login successful') {
        navigate('/orders');
      }
    } catch (error) {
      setMessage('Invalid email or password');
    }
  }

  return (
    <div className="auth-box">
      <h2>User Login</h2>
      <div className="form-group">
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button onClick={handleLogin}>Login</button>
      <button className="btn-secondary" onClick={() => navigate('/register')}>
        New user? Register
      </button>
      <p className="msg">{message}</p>
    </div>
  );
}

export default Login;
