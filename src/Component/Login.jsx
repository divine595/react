import { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    const endpoint = isSignup ? 'register' : 'login';
    const payload = isSignup ? formData : { username: formData.username, password: formData.password };
    
    try {
      const response = await fetch(`http://localhost:5000/api/users/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      
      if (response.ok) {
        if (isSignup) {
          setSuccess('Account created! Please login.');
          setIsSignup(false);
          setFormData({ username: '', email: '', password: '' });
        } else {
          onLogin(data.user, data.token);
        }
      } else {
        setError(data.message || `${isSignup ? 'Signup' : 'Login'} failed`);
      }
    } catch (error) {
      setError('Server error. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>{isSignup ? 'Sign Up' : 'Login'}</h2>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        {isSignup && (
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        )}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button type="submit">{isSignup ? 'Sign Up' : 'Login'}</button>
        <p className="toggle-text">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}
          <span onClick={() => { setIsSignup(!isSignup); setError(''); setSuccess(''); }}>
            {isSignup ? ' Login' : ' Sign Up'}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;