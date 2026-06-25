import { useNavigate } from 'react-router-dom';

export default function LandingScreen() {
  const navigate = useNavigate();

  return (
    <div style={{ 
      padding: '50px 20px 30px 20px', 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100%', 
      justifyContent: 'space-between', 
      boxSizing: 'border-box',
      width: '100%'
    }}>

      
      <div style={{ textAlign: 'left', marginTop: 'auto', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1d1d1d', margin: '0 0 12px 0' }}>
          Welcome to PopX
        </h1>
        <p style={{ fontSize: '15px', color: '#8d8d8d', margin: 0, lineHeight: '1.5' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
        <button 
          onClick={() => navigate('/signup')}
          style={{
            backgroundColor: '#6C25FF',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            padding: '16px 0',
            fontSize: '15px',
            fontWeight: '600',
            cursor: 'pointer',
            textAlign: 'center'
          }}
        >
          Create Account
        </button>
        
        <button 
          onClick={() => navigate('/login')}
          style={{
            backgroundColor: '#CBC3E3',
            color: '#1d1d1d',
            border: 'none',
            borderRadius: '6px',
            padding: '16px 0',
            fontSize: '15px',
            fontWeight: '600',
            cursor: 'pointer',
            textAlign: 'center'
          }}
        >
          Already Registered? Login
        </button>
      </div>
      
    </div>
  );
}