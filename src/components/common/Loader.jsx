// src/components/common/Loader.jsx
// Reusable loading spinner component
// Shows animated loader during data fetching

import React from 'react';

const Loader = ({ size = 'medium', text = 'Loading...' }) => {
  const loaderSizes = {
    small: '20px',
    medium: '40px',
    large: '60px'
  };

  const loaderStyle = {
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #2c3e50',
    borderRadius: '50%',
    width: loaderSizes[size],
    height: loaderSizes[size],
    animation: 'spin 1s linear infinite'
  };

  return (
    <div className="loader-container" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={loaderStyle}></div>
      {text && <p style={{ marginTop: '1rem', color: '#666' }}>{text}</p>}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Loader;