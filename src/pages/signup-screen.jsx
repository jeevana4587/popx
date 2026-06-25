import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SignupScreen() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'no'
  });

  // Keep track of whether the user has touched/interacted with the password field
  const [passwordTouched, setPasswordTouched] = useState(false);

  const handleInputChange = (field, value) => {
    // Validation Rule for Phone Number: If editing phone, strip out any non-numeric characters instantly
    if (field === 'phone') {
      const onlyNumbers = value.replace(/[^0-8]/g, ''); // Removes everything except digits
      setFormData(prev => ({ ...prev, [field]: onlyNumbers }));
      return;
    }

    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    
    // Explicit final validation block before handling routing state logic
    if (!formData.fullName || !formData.email || !formData.password) {
      alert('Please fill out all required fields.');
      return;
    }

    if (formData.password.length < 6) {
      setPasswordTouched(true);
      alert('Password must be at least 6 characters long.');
      return;
    }

    // Save registration details to localStorage for the login page verification check
    localStorage.setItem('registeredUser', JSON.stringify(formData));

    // Redirect straight to profile passing the layout data object parameters
    navigate('/profile', { state: { user: formData } });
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

  // Determine if the validation error message should be displayed inline
  const isPasswordTooShort = passwordTouched && formData.password.length > 0 && formData.password.length < 6;

  return (
    <form 
      onSubmit={handleCreateAccount}
      style={{ 
        padding: '30px 24px', 
        display: 'flex', 
        flexDirection: 'column', 
        height: '100%', 
        justifyContent: 'space-between', 
        boxSizing: 'border-box', 
        width: '100%' 
      }}
    >
      {/* Top Section: Inputs Area */}
      <div>
        <div style={{ marginBottom: '30px', textAlign: 'left' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#1d1d1d', margin: 0 }}>
            Create your<br />PopX account
          </h1>
        </div>

        <div>
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Full Name<span style={{ color: 'red' }}>*</span></label>
            <input 
              type="text" 
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              style={inputStyle} 
              required
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Phone number<span style={{ color: 'red' }}>*</span></label>
            <input 
              type="text" // Kept as text to intercept custom key strings cleanly
              inputMode="numeric" // Forces number-pad display keyboard view layer rules on mobile screens
              placeholder="Enter phone number (numbers only)"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              style={inputStyle} 
              required
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Email address<span style={{ color: 'red' }}>*</span></label>
            <input 
              type="email" 
              placeholder="Enter email address"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              style={inputStyle} 
              required
            />
          </div>

          <div style={{ position: 'relative', marginBottom: isPasswordTooShort ? '12px' : '24px' }}>
            <label style={labelStyle}>Password<span style={{ color: 'red' }}>*</span></label>
            <input 
              type="password" 
              placeholder="Create a password"
              value={formData.password}
              onBlur={() => setPasswordTouched(true)}
              onChange={(e) => handleInputChange('password', e.target.value)}
              style={{
                ...inputStyle,
                border: isPasswordTooShort ? '1px solid #FF4444' : '1px solid #D5D5D5'
              }} 
              required
            />
            {isPasswordTooShort && (
              <span style={{ 
                display: 'block', 
                color: '#FF4444', 
                fontSize: '11px', 
                fontWeight: '500', 
                marginTop: '4px', 
                textAlign: 'left',
                paddingLeft: '4px'
              }}>
                Password must be at least 6 characters long.
              </span>
            )}
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Company name</label>
            <input 
              type="text" 
              placeholder="Enter company name"
              value={formData.companyName}
              onChange={(e) => handleInputChange('companyName', e.target.value)}
              style={inputStyle} 
            />
          </div>

          <div style={{ marginBottom: '20px', textAlign: 'left' }}>
            <p style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#1d1d1d', fontWeight: '500' }}>
              Are you an Agency?<span style={{ color: 'red' }}>*</span>
            </p>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#1d1d1d', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="agency" 
                  checked={formData.isAgency === 'yes'} 
                  onChange={() => handleInputChange('isAgency', 'yes')}
                  style={{ accentColor: '#6C25FF', width: '16px', height: '16px' }}
                />
                Yes
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#1d1d1d', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="agency" 
                  checked={formData.isAgency === 'no'} 
                  onChange={() => handleInputChange('isAgency', 'no')}
                  style={{ accentColor: '#6C25FF', width: '16px', height: '16px' }}
                />
                No
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Fixed Inline Position Button */}
      <div style={{ width: '100%', marginTop: '10px' }}>
        <button 
          type="submit"
          style={{
            width: '100%',
            backgroundColor: '#6C25FF',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            padding: '16px 0',
            fontSize: '15px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Create Account
        </button>
      </div>
    </form>
  );
}