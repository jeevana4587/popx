import { useLocation } from 'react-router-dom';

export default function Profile() {
  const location = useLocation();
  
  
  const getProfileData = () => {
    if (location.state?.user) {
      return location.state.user;
    }
    const saved = localStorage.getItem('registeredUser');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      fullName: 'Marry Doe',
      email: 'Marry@Gmail.Com'
    };
  };

  const userData = getProfileData();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', boxSizing: 'border-box', backgroundColor: '#fff', width: '100%' }}>
      
      
      <div style={{ 
        padding: '18px 24px', 
        borderBottom: '1px solid #EAEAEA', 
        backgroundColor: '#fff',
        textAlign: 'left'
      }}>
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#1d1d1d' }}>Account Settings</h2>
      </div>

      
      <div style={{ padding: '24px 24px', backgroundColor: '#fcfcfc', flex: 1, textAlign: 'left' }}>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '20px', textAlign: 'left' }}>
          
          
          <div style={{ position: 'relative', width: '64px', height: '64px', flexShrink: 0 }}>
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80" 
              alt={userData.fullName} 
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                objectFit: 'cover'
              }}
            />
            <div style={{
              position: 'absolute',
              bottom: '0',
              right: '0',
              backgroundColor: '#6C25FF',
              borderRadius: '50%',
              width: '18px',
              height: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1.5px solid #fff'
            }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
            </div>
          </div>

          
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ margin: '0 0 4px 0', fontSize: '15px', fontWeight: '700', color: '#1d1d1d', textAlign: 'left' }}>
              {userData.fullName}
            </h3>
            <p style={{ margin: 0, fontSize: '13px', color: '#5d5d5d', textAlign: 'left' }}>
              {userData.email}
            </p>
          </div>
        </div>

        
        <p style={{ 
          fontSize: '13px', 
          color: '#1d1d1d', 
          lineHeight: '1.5', 
          margin: '0 0 25px 0',
          textAlign: 'left'
        }}>
          Lorem Ipsum Dolor Sit Amer, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        
        <div style={{ borderTop: '1px dashed #CBCBCB', width: '100%', height: '1px' }} />
      </div>

    </div>
  );
}