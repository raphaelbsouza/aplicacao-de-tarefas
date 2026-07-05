import React, { useContext, useState } from 'react';
import { TaskContext } from '../context/TaskContext';

const TaskItem = ({ task }) => {
  const { removeTask, editTask, toggleTask } = useContext(TaskContext);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description);

  const handleSave = () => {
    if (!editTitle.trim()) return;
    editTask({ ...task, title: editTitle, description: editDesc });
    setEditing(false);
  };

  const cardStyle = {
    backgroundColor: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '12px',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
    opacity: task.completed ? 0.6 : 1,
  };

  if (editing) {
    return (
      <div style={cardStyle}>
        <input
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '8px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
        />
        <textarea
          value={editDesc}
          onChange={(e) => setEditDesc(e.target.value)}
          rows={2}
          style={{ width: '100%', padding: '8px', marginBottom: '8px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
        />
        <button onClick={handleSave} style={{ marginRight: '8px', padding: '6px 14px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Salvar
        </button>
        <button onClick={() => setEditing(false)} style={{ padding: '6px 14px', backgroundColor: '#6b7280', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Cancelar
        </button>
      </div>
    );
  }

  return (
    <div style={cardStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 4px', textDecoration: task.completed ? 'line-through' : 'none', color: '#1f2937' }}>
            {task.title}
          </h3>
          {task.description && (
            <p style={{ margin: '0 0 4px', color: '#6b7280', fontSize: '14px' }}>{task.description}</p>
          )}
          <span style={{ fontSize: '12px', color: '#9ca3af' }}>Criado em: {task.createdAt}</span>
        </div>
        <div style={{ display: 'flex', gap: '8px', marginLeft: '16px' }}>
          <button
            onClick={() => toggleTask(task.id)}
            title={task.completed ? 'Desmarcar' : 'Concluir'}
            style={{ padding: '6px 10px', backgroundColor: task.completed ? '#6b7280' : '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            {task.completed ? '↩' : '✓'}
          </button>
          <button
            onClick={() => setEditing(true)}
            style={{ padding: '6px 10px', backgroundColor: '#f59e0b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            ✏️
          </button>
          <button
            onClick={() => removeTask(task.id)}
            style={{ padding: '6px 10px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
