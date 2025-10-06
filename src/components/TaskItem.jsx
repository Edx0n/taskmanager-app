import React from 'react';

const TaskItem = ({ task, onToggleComplete, onEdit, onDelete }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'var(--priority-high)';
      case 'Medium': return 'var(--priority-medium)';
      case 'Low': return 'var(--priority-low)';
      default: return '#999';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task.id)}
      />
      <div className="task-details">
        <h3 className="task-title">{task.title}</h3>
        <p className="task-description">{task.description}</p>
        <div className="task-meta">
          {task.category && <span className="category-tag">{task.category}</span>}
          {task.priority && (
            <span className={`priority-tag ${task.priority}`} style={{ backgroundColor: getPriorityColor(task.priority) }}>
              {task.priority}
            </span>
          )}
          {task.dueDate && <span>📅 {formatDate(task.dueDate)}</span>}
        </div>
      </div>
      <div className="task-actions">
        <button onClick={() => onEdit(task)} className="btn-icon" title="Edit Task">
          ✏️
        </button>
        <button onClick={() => onDelete(task.id)} className="btn-icon btn-delete" title="Delete Task">
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
