import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isFormFilled = email.trim() !== '' && password.trim() !== '';

  const handleLogin = (e) => {
    e.preventDefault();
    const storedUserRaw = localStorage.getItem('registeredUser');
    
    if (storedUserRaw) {
      const storedUser = JSON.parse(storedUserRaw);
      if (storedUser.email === email && storedUser.password === password) {
        navigate('/profile', { state: { user: storedUser } });
        return;
      }
    }
    
    navigate('/profile', { 
      state: { 
        user: { fullName: email.split('@')[0] || 'User', email: email } 
      } 
    });
  };

  const inputGroupStyle = {
    position: 'relative',
    marginBottom: '24px'
  };

  const labelStyle = {
    position: 'absolute',
    top: '-8px',
    left: '12px',
    backgroundColor: '#ffffff',
    padding: '0 4px',
    fontSize: '11px',
    color: '#6C25FF',
    fontWeight: '500'
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 12px',
    border: '1px solid #D5D5D5',
    borderRadius: '6px',
    fontSize: '13px',
    backgroundColor: 'transparent',
    outline: 'none',
    boxSizing: 'border-box',
    color: '#1d1d1d'
  };

  return (
    <form 
      onSubmit={handleLogin}
      style={{ padding: '40px 24px 30px 24px', display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box', width: '100%' }}
    >
      <div style={{ marginBottom: '35px', textAlign: 'left' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#1d1d1d', margin: '0 0 10px 0', lineHeight: '1.2' }}>
          Signin to your<br />PopX account
        </h1>
        <p style={{ fontSize: '14px', color: '#8d8d8d', margin: 0, lineHeight: '1.4' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      <div style={{ flex: 1 }}>
        <div style={inputGroupStyle}>
          <label style={labelStyle}>Email Address</label>
          <input 
            type="email" 
            placeholder="Enter email address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            required
          />
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>Password</label>
          <input 
            type="password" 
            placeholder="Enter password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            required
          />
        </div>

        <button 
          type="submit"
          style={{
            width: '100%',
            backgroundColor: isFormFilled ? '#6C25FF' : '#CBCBCB', 
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            padding: '14px 0',
            fontSize: '14px',
            fontWeight: '600',
            cursor: isFormFilled ? 'pointer' : 'not-allowed',
            marginTop: '10px'
          }}
        >
          Login
        </button>
      </div>
    </form>
  );
}