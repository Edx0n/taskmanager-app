import React, { useState, useEffect, useRef } from 'react';
import useTaskStore from '../store/useTaskStore.js';

const TaskForm = ({ taskToEdit, onClose }) => {
  const addTask = useTaskStore((state) => state.addTask);
  const updateTask = useTaskStore((state) => state.updateTask);
  const categories = useTaskStore((state) => state.categories);
  const addCategory = useTaskStore((state) => state.addCategory);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    priority: 'Medium',
    dueDate: '',
  });
  const [newCategoryName, setNewCategoryName] = useState('');
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  useEffect(() => {
    if (taskToEdit) {
      setFormData({
        title: taskToEdit.title || '',
        description: taskToEdit.description || '',
        category: taskToEdit.category || '',
        priority: taskToEdit.priority || 'Medium',
        dueDate: taskToEdit.dueDate || '',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: '',
        priority: 'Medium',
        dueDate: '',
      });
    }
  }, [taskToEdit]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required.';
    if (!formData.category.trim()) newErrors.category = 'Category is required.';
    if (!formData.priority) newErrors.priority = 'Priority is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddCategory = () => {
    if (newCategoryName.trim() && !categories.includes(newCategoryName.trim())) {
      addCategory(newCategoryName.trim());
      setFormData((prev) => ({ ...prev, category: newCategoryName.trim() }));
      setNewCategoryName('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (taskToEdit) {
      updateTask({ ...formData, id: taskToEdit.id, completed: taskToEdit.completed });
    } else {
      addTask(formData);
    }
    onClose();
  };

  // Close form if click outside modal
  const handleOverlayClick = (e) => {
    if (formRef.current && !formRef.current.contains(e.target)) {
      onClose();
    }
  };


  return (
    <div className="task-form-overlay visible" onClick={handleOverlayClick}>
      <div className="task-form-modal" ref={formRef}>
        <button onClick={onClose} className="close-form-btn" title="Close (Esc)">✕</button>
        <h2>{taskToEdit ? 'Edit Task' : 'Add New Task'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title <span style={{color:'red'}}>*</span></label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Finish project report"
              required
            />
            {errors.title && <p style={{ color: 'red', fontSize: '0.9em', marginTop: '5px' }}>{errors.title}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Detailed description of the task..."
            ></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="category">Category <span style={{color:'red'}}>*</span></label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <p style={{ color: 'red', fontSize: '0.9em', marginTop: '5px' }}>{errors.category}</p>}
            <div className="add-category-section" style={{marginTop: '10px'}}>
              <input
                type="text"
                placeholder="New category name"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
              />
              <button type="button" onClick={handleAddCategory} className="btn btn-secondary">
                Add Category
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority <span style={{color:'red'}}>*</span></label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              required
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            {errors.priority && <p style={{ color: 'red', fontSize: '0.9em', marginTop: '5px' }}>{errors.priority}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="dueDate">Due Date</label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
            />
          </div>

          <div className="task-form-actions">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn">
              {taskToEdit ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
