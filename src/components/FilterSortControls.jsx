import React, { useState } from 'react';
import useTaskStore from '../store/useTaskStore.js';

const FilterSortControls = ({ onAddTask }) => {
  const { categories, filterCategory, filterPriority, searchTerm,
          setFilterCategory, setFilterPriority, setSearchTerm, addCategory } = useTaskStore();

  const [newCategoryInput, setNewCategoryInput] = useState('');

  const handleAddCategory = () => {
    if (newCategoryInput.trim()) {
      addCategory(newCategoryInput.trim());
      setNewCategoryInput('');
    }
  };

  return (
    <div className="filters-container">
      <div className="card">
        <h2>Filters & Search 🔍</h2>
        <div className="filter-group">
          <label htmlFor="search">Search Tasks:</label>
          <input
            type="text"
            id="search"
            placeholder="Search by title or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="category-filter">Filter by Category:</label>
          <select
            id="category-filter"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="priority-filter">Filter by Priority:</label>
          <select
            id="priority-filter"
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      <div className="card">
        <h2>Manage Categories 🏷️</h2>
        <div className="add-category-section">
          <input
            type="text"
            placeholder="Add new category..."
            value={newCategoryInput}
            onChange={(e) => setNewCategoryInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
          />
          <button onClick={handleAddCategory} className="btn btn-secondary">
            Add
          </button>
        </div>
        <div className="category-list">
          {categories.length === 0 ? (
            <p style={{fontSize: '0.9em', color: '#777'}}>No categories yet. Add some!</p>
          ) : (
            categories.map((cat) => (
              <span key={cat} className="category-list-item">
                {cat}
              </span>
            ))
          )}
        </div>
      </div>

      <div className="add-task-btn-wrapper">
        <button onClick={onAddTask} className="btn">
          ➕ Add New Task (N)
        </button>
      </div>
    </div>
  );
};

export default FilterSortControls;
