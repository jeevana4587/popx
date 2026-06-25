export default function MobileLayout({ children }) {
  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#ffffff',
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    margin: 0,
    padding: '20px',
    boxSizing: 'border-box'
  };

  const frameStyle = {
    width: '375px',
    height: '812px',
    backgroundColor: '#ffffff',
    border: '1px solid #dcdcdc',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
    overflowY: 'scroll', 
    msOverflowStyle: 'none', 
    scrollbarWidth: 'none',  
  };

  return (
    <div style={containerStyle}>
      
      <style>{`
        div::-webkit-scrollbar {
          display: none !important;
        }
      `}</style>
      
      <div style={frameStyle}>
        {children}
      </div>
    </div>
  );
}