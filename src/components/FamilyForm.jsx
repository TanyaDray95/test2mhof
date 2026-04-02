import { useState } from 'react';
import './FamilyForm.css';

const initialFamilyState = {
  id: '',
  name: '',
  ancestor: '',
  generation: '',
  color: '#3498db',
  description: ''
};

const colorOptions = [
  '#3498db', '#2ecc71', '#9b59b6', '#e74c3c', '#f39c12',
  '#1abc9c', '#34495e', '#e67e22', '#7f8c8d', '#8B3A2A',
  '#4A6741', '#2C5F7A', '#7A4E2D', '#5C4033'
];

export default function FamilyForm({ 
  family = null, 
  onSubmit, 
  onCancel,
  isLoading = false 
}) {
  const [formData, setFormData] = useState(family || initialFamilyState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="family-form" onSubmit={handleSubmit}>
      <h3>{family ? 'Edit Family' : 'Add New Family'}</h3>
      
      <div className="form-group">
        <label htmlFor="id">Family ID (URL Slug) *</label>
        <input
          type="text"
          id="id"
          name="id"
          value={formData.id}
          onChange={handleChange}
          required
          placeholder="e.g., my-family"
          pattern="^[a-z0-9-]+$"
          title="Lowercase letters, numbers, and hyphens only"
          disabled={!!family}
        />
        <small>This will be used in the URL (e.g., /family/my-family)</small>
      </div>

      <div className="form-group">
        <label htmlFor="name">Family Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="e.g., The Smith Family"
        />
      </div>

      <div className="form-group">
        <label htmlFor="ancestor">Ancestor *</label>
        <input
          type="text"
          id="ancestor"
          name="ancestor"
          value={formData.ancestor}
          onChange={handleChange}
          required
          placeholder="Name of the founding ancestor"
        />
      </div>

      <div className="form-group">
        <label htmlFor="generation">Generation</label>
        <input
          type="text"
          id="generation"
          name="generation"
          value={formData.generation}
          onChange={handleChange}
          placeholder="e.g., 2nd Generation"
        />
      </div>

      <div className="form-group">
        <label>Family Color</label>
        <div className="color-picker">
          {colorOptions.map(color => (
            <button
              key={color}
              type="button"
              className={`color-option ${formData.color === color ? 'selected' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => setFormData(prev => ({ ...prev, color }))}
              title={color}
            />
          ))}
          <input
            type="color"
            name="color"
            value={formData.color}
            onChange={handleChange}
            className="custom-color"
            title="Custom color"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          placeholder="History and description of this family line..."
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : (family ? 'Update Family' : 'Add Family')}
        </button>
      </div>
    </form>
  );
}
