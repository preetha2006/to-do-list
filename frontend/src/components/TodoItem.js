import React, { useState } from 'react';
import '../styles/TodoItem.css';

function TodoItem({ todo, onToggle, onDelete, onEdit, index }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleEdit = () => {
    if (editTitle.trim() && editTitle !== todo.title) {
      onEdit(todo._id, editTitle.trim());
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditTitle(todo.title);
      setIsEditing(false);
    }
  };

  const rotations = ['-1deg', '1deg', '-0.5deg', '0.5deg'];
  const rotation = rotations[index % rotations.length];

  return (
    <div 
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      style={{ transform: `rotate(${rotation})` }}
    >
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo._id)}
          className="todo-checkbox"
          id={`todo-${todo._id}`}
        />
        <label htmlFor={`todo-${todo._id}`} className="checkbox-label">
          <span className="checkbox-custom"></span>
        </label>

        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleEdit}
            onKeyDown={handleKeyPress}
            className="edit-input"
            autoFocus
            maxLength={100}
          />
        ) : (
          <span className="todo-title" onDoubleClick={() => setIsEditing(true)}>
            {todo.title}
          </span>
        )}
      </div>

      <div className="todo-actions">
        <button
          onClick={() => setIsEditing(true)}
          className="action-button edit-button"
          title="Edit"
          disabled={todo.completed}
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(todo._id)}
          className="action-button delete-button"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default TodoItem;