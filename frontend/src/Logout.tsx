import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from './api';

function Logout() {
  const navigate = useNavigate();
  const [message, setMessage] = useState('Logging out...');

  useEffect(() => {
    async function handleLogout() {
      try {
        await API.post('/logout');
        setMessage('Logout successful');
        navigate('/login', { replace: true });
      } catch (error) {
        setMessage('Logout failed');
      }
    }
    handleLogout();
  }, [navigate]);

  return (
    <div className="auth-box">
      <h2>{message}</h2>
    </div>
  );
}

export default Logout;
