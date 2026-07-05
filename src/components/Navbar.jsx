import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const linkStyle = (path) => ({
    marginRight: '16px',
    textDecoration: 'none',
    fontWeight: location.pathname === path ? 'bold' : 'normal',
    color: location.pathname === path ? '#4f46e5' : '#374151',
    borderBottom: location.pathname === path ? '2px solid #4f46e5' : 'none',
    paddingBottom: '4px',
  });

  return (
    <nav style={{
      backgroundColor: '#ffffff',
      padding: '16px 24px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    }}>
      <span style={{ fontWeight: 'bold', fontSize: '18px', marginRight: '24px', color: '#1f2937' }}>
        📋 Tarefas
      </span>
      <Link to="/" style={linkStyle('/')}>Home</Link>
      <Link to="/add-task" style={linkStyle('/add-task')}>Adicionar Tarefa</Link>
    </nav>
  );
};

export default Navbar;
