import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList.jsx';
import TaskForm from './components/TaskForm.jsx';
import FilterSortControls from './components/FilterSortControls.jsx';

function App() {
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const handleOpenForm = (task = null) => {
    setTaskToEdit(task);
    setShowTaskForm(true);
  };

  const handleCloseForm = () => {
    setShowTaskForm(false);
    setTaskToEdit(null);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'n' || event.key === 'N') {
        event.preventDefault(); // Prevent default browser behavior (e.g., find)
        handleOpenForm();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []); // Empty dependency array means this runs once on mount

  return (
    <div className="app-container">
      <FilterSortControls onAddTask={() => handleOpenForm()} />

      <div className="main-content">
        <h1>Task Manager 📋</h1>
        <TaskList onEditTask={handleOpenForm} />
      </div>

      {showTaskForm && (
        <TaskForm
          taskToEdit={taskToEdit}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}

export default App;
