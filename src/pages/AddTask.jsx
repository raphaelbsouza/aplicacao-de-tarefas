import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

const AddTask = () => {
  const { addTask } = useContext(TaskContext);
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('O título é obrigatório.');
      return;
    }
    addTask({ title, description });
    navigate('/');
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #d1d5db',
    fontSize: '16px',
    boxSizing: 'border-box',
    marginBottom: '16px',
  };

  return (
    <div style={{ maxWidth: '560px', margin: '32px auto', padding: '0 16px' }}>
      <h1 style={{ color: '#1f2937', marginBottom: '24px' }}>Adicionar Tarefa</h1>

      <form onSubmit={handleSubmit} style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold', color: '#374151' }}>
          Título *
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setError(''); }}
          placeholder="Digite o título da tarefa"
          style={inputStyle}
        />

        {error && <p style={{ color: '#ef4444', marginTop: '-12px', marginBottom: '12px', fontSize: '14px' }}>{error}</p>}

        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold', color: '#374151' }}>
          Descrição (opcional)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descreva a tarefa..."
          rows={4}
          style={{ ...inputStyle }}
        />

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            type="submit"
            style={{ flex: 1, padding: '10px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Adicionar
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            style={{ flex: 1, padding: '10px', backgroundColor: '#e5e7eb', color: '#374151', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer' }}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTask;
