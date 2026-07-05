import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';
import TaskItem from '../components/TaskItem';

const Home = () => {
  const { tasks } = useContext(TaskContext);
  const [filtro, setFiltro] = useState('todas');

  const tarefasFiltradas = tasks.filter((t) => {
    if (filtro === 'pendentes') return !t.completed;
    if (filtro === 'concluidas') return t.completed;
    return true;
  });

  return (
    <div style={{ maxWidth: '720px', margin: '32px auto', padding: '0 16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ margin: 0, color: '#1f2937' }}>Minhas Tarefas</h1>
        <Link
          to="/add-task"
          style={{
            padding: '10px 20px',
            backgroundColor: '#4f46e5',
            color: '#ffffff',
            textDecoration: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
          }}
        >
          + Nova Tarefa
        </Link>
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '8px' }}>
        {['todas', 'pendentes', 'concluidas'].map((f) => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            style={{
              padding: '6px 16px',
              borderRadius: '20px',
              border: 'none',
              cursor: 'pointer',
              backgroundColor: filtro === f ? '#4f46e5' : '#e5e7eb',
              color: filtro === f ? '#fff' : '#374151',
              fontWeight: filtro === f ? 'bold' : 'normal',
              textTransform: 'capitalize',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {tarefasFiltradas.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px', color: '#9ca3af', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
          <p style={{ fontSize: '32px', margin: '0 0 8px' }}>📋</p>
          <p>Nenhuma tarefa encontrada.</p>
          <Link to="/add-task" style={{ color: '#4f46e5' }}>Adicionar tarefa</Link>
        </div>
      ) : (
        tarefasFiltradas.map((task) => <TaskItem key={task.id} task={task} />)
      )}

      <div style={{ marginTop: '16px', fontSize: '14px', color: '#6b7280' }}>
        Total: {tasks.length} | Concluídas: {tasks.filter((t) => t.completed).length} | Pendentes: {tasks.filter((t) => !t.completed).length}
      </div>
    </div>
  );
};

export default Home;
