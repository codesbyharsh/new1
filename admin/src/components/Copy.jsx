import React from 'react';

const Copy = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        marginTop: '2rem',
        fontSize: '0.875rem',
        color: '#666',
      }}
    >
      &copy; {currentYear} My Company.
    </div>
  );
};

export default Copy;