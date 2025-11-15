import React, { useState } from 'react';
import '../styles/TodoForm.css';

function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim());
      setTitle('');
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-container">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done? ✨"
          className="todo-input"
          maxLength={100}
        />
        <button type="submit" className="add-button">
          <span className="button-icon">➕</span>
          <span className="button-text">Add Task</span>
        </button>
      </div>
      <div className="character-count">
        {title.length}/100 characters
      </div>
    </form>
  );
}

export default TodoForm;