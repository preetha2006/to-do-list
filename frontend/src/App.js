import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch todos from backend
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get('/api/todos');
      setTodos(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching todos:', error);
      setLoading(false);
    }
  };

  // Add new todo
  const addTodo = async (title) => {
    try {
      const response = await axios.post('/api/todos', { title });
      setTodos([response.data, ...todos]);
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  // Toggle todo completion
  const toggleTodo = async (id) => {
    try {
      const todo = todos.find(t => t._id === id);
      const response = await axios.patch(`/api/todos/${id}`, {
        completed: !todo.completed
      });
      setTodos(todos.map(t => t._id === id ? response.data : t));
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`/api/todos/${id}`);
      setTodos(todos.filter(t => t._id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  // Edit todo
  const editTodo = async (id, newTitle) => {
    try {
      const response = await axios.patch(`/api/todos/${id}`, {
        title: newTitle
      });
      setTodos(todos.map(t => t._id === id ? response.data : t));
    } catch (error) {
      console.error('Error editing todo:', error);
    }
  };

  const completedCount = todos.filter(t => t.completed).length;
  const totalCount = todos.length;

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-decoration">✨ 🌸 ✨</div>
          <h1 className="title">My Todo List</h1>
          <p className="subtitle">Stay organized, stay cute! 💕</p>
          <div className="header-decoration">✨ 🌸 ✨</div>
        </header>

        {/* Stats */}
        <div className="stats">
          <div className="stat-card">
            <span className="stat-icon">📝</span>
            <div>
              <div className="stat-number">{totalCount}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">✅</span>
            <div>
              <div className="stat-number">{completedCount}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">⏰</span>
            <div>
              <div className="stat-number">{totalCount - completedCount}</div>
              <div className="stat-label">Remaining</div>
            </div>
          </div>
        </div>

        {/* Add Todo Form */}
        <TodoForm onAdd={addTodo} />

        {/* Todo List */}
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading your tasks...</p>
          </div>
        ) : (
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        )}

        {/* Empty State */}
        {!loading && todos.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">🎉</span>
            <h3>No tasks yet!</h3>
            <p>Add your first task above to get started</p>
          </div>
        )}

        {/* Footer */}
        <footer className="footer">
          <p>Made with 💖 by Flora</p>
        </footer>
      </div>
    </div>
  );
}

export default App;