import React from 'react';
import TaskItem from './TaskItem.jsx';
import useTaskStore from '../store/useTaskStore.js';

const TaskList = ({ onEditTask }) => {
  const { tasks, filterCategory, filterPriority, searchTerm, toggleTaskCompletion, deleteTask } = useTaskStore();

  const filteredTasks = tasks.filter(task => {
    const matchesCategory = filterCategory === 'All' || task.category === filterCategory;
    const matchesPriority = filterPriority === 'All' || task.priority === filterPriority;
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          task.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesPriority && matchesSearch;
  }).sort((a, b) => {
    // Sort by completion status (incomplete first)
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    // Then by priority (High, Medium, Low)
    const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });


  return (
    <div className="task-list-container card">
      <h2>Your Tasks 🚀</h2>
      {filteredTasks.length === 0 ? (
        <p className="no-tasks-message">No tasks found matching your criteria. Try adding one or adjusting filters!</p>
      ) : (
        <div className="task-list">
          {filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={toggleTaskCompletion}
              onEdit={onEditTask}
              onDelete={deleteTask}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
