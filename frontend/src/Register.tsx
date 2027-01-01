import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from './api';

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function handleRegister() {
    if (!name || !email || !password) {
      setMessage('Please fill all the fields');
      return;
    }
    try {
      const response = await API.post('/register', { name, email, password });
      setMessage(response.data.message);
      if (response.data.message === 'Registration successful') {
        navigate('/login');
      }
    } catch (error) {
      setMessage('Registration failed');
    }
  }

  return (
    <div className="auth-box">
      <h2>User Registration</h2>
      <div className="form-group">
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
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
      <button onClick={handleRegister}>Register</button>
      <button className="btn-secondary" onClick={() => navigate('/login')}>
        Already registered? Login
      </button>
      <p className="msg">{message}</p>
    </div>
  );
}

export default Register;
