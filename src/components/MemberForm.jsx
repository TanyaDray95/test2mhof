import { useState } from 'react';
import './MemberForm.css';

const initialMemberState = {
  family_id: '',
  name: '',
  generation: '',
  dob: '',
  dod: '',
  role: '',
  children: '',
  spouses: '',
  birth_place: '',
  burial_place: '',
  occupation: '',
  spouse_name: '',
  spouse_totem: '',
  baptism_date: '',
  baptism_name: '',
  wedding_date: '',
  notes: '',
  image_url: ''
};

export default function MemberForm({ 
  member = null, 
  families = [], 
  onSubmit, 
  onCancel,
  isLoading = false 
}) {
  const [formData, setFormData] = useState(member || initialMemberState);
  const [imagePreview, setImagePreview] = useState(member?.image_url || '');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setFormData(prev => ({ ...prev, imageFile: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Prepare data for submission
    const submitData = {
      ...formData,
      children: formData.children ? parseInt(formData.children) : null,
      spouses: formData.spouses ? parseInt(formData.spouses) : null
    };
    
    // Remove the imageFile from submission as it's handled separately
    delete submitData.imageFile;
    
    await onSubmit(submitData, formData.imageFile);
  };

  return (
    <form className="member-form" onSubmit={handleSubmit}>
      <h3>{member ? 'Edit Family Member' : 'Add New Family Member'}</h3>
      
      <div className="form-section">
        <h4>Basic Information</h4>
        
        <div className="form-group">
          <label htmlFor="family_id">Family *</label>
          <select
            id="family_id"
            name="family_id"
            value={formData.family_id}
            onChange={handleChange}
            required
          >
            <option value="">Select a family</option>
            {families.map(family => (
              <option key={family.id} value={family.id}>
                {family.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter full name"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="generation">Generation</label>
            <input
              type="text"
              id="generation"
              name="generation"
              value={formData.generation}
              onChange={handleChange}
              placeholder="e.g., 1st, 2nd, 3rd"
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Role</label>
            <input
              type="text"
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="e.g., Patriarch, Son, Daughter"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="dob">Date of Birth</label>
            <input
              type="text"
              id="dob"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              placeholder="e.g., c.1940 or 15.03.1960"
            />
          </div>

          <div className="form-group">
            <label htmlFor="dod">Date of Death</label>
            <input
              type="text"
              id="dod"
              name="dod"
              value={formData.dod}
              onChange={handleChange}
              placeholder="e.g., 20.01.2020"
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h4>Places</h4>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="birth_place">Birth Place</label>
            <input
              type="text"
              id="birth_place"
              name="birth_place"
              value={formData.birth_place}
              onChange={handleChange}
              placeholder="Village/Town"
            />
          </div>

          <div className="form-group">
            <label htmlFor="burial_place">Burial Place</label>
            <input
              type="text"
              id="burial_place"
              name="burial_place"
              value={formData.burial_place}
              onChange={handleChange}
              placeholder="Village/Town/Cemetery"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="occupation">Occupation</label>
          <input
            type="text"
            id="occupation"
            name="occupation"
            value={formData.occupation}
            onChange={handleChange}
            placeholder="Profession or occupation"
          />
        </div>
      </div>

      <div className="form-section">
        <h4>Spouse Information</h4>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="spouse_name">Spouse Name</label>
            <input
              type="text"
              id="spouse_name"
              name="spouse_name"
              value={formData.spouse_name}
              onChange={handleChange}
              placeholder="Name of spouse"
            />
          </div>

          <div className="form-group">
            <label htmlFor="spouse_totem">Spouse Totem</label>
            <input
              type="text"
              id="spouse_totem"
              name="spouse_totem"
              value={formData.spouse_totem}
              onChange={handleChange}
              placeholder="e.g., Shumba, Moyo"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="children">Number of Children</label>
            <input
              type="number"
              id="children"
              name="children"
              value={formData.children}
              onChange={handleChange}
              min="0"
              placeholder="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="spouses">Number of Spouses</label>
            <input
              type="number"
              id="spouses"
              name="spouses"
              value={formData.spouses}
              onChange={handleChange}
              min="0"
              placeholder="0"
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h4>Religious & Marriage Details</h4>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="baptism_date">Baptism Date</label>
            <input
              type="text"
              id="baptism_date"
              name="baptism_date"
              value={formData.baptism_date}
              onChange={handleChange}
              placeholder="e.g., 25.12.1950"
            />
          </div>

          <div className="form-group">
            <label htmlFor="baptism_name">Baptism Name</label>
            <input
              type="text"
              id="baptism_name"
              name="baptism_name"
              value={formData.baptism_name}
              onChange={handleChange}
              placeholder="Christian name"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="wedding_date">Wedding Date</label>
          <input
            type="text"
            id="wedding_date"
            name="wedding_date"
            value={formData.wedding_date}
            onChange={handleChange}
            placeholder="e.g., 15.06.1970"
          />
        </div>
      </div>

      <div className="form-section">
        <h4>Photo</h4>
        
        <div className="form-group">
          <label htmlFor="image">Profile Photo</label>
          <input
            type="file"
            id="image"
            name="image"
            accept="image/*"
            onChange={handleImageChange}
            className="file-input"
          />
          {imagePreview && (
            <div className="image-preview">
              <img src={imagePreview} alt="Preview" />
              <button 
                type="button" 
                className="remove-image"
                onClick={() => {
                  setImagePreview('');
                  setFormData(prev => ({ ...prev, imageFile: null, image_url: '' }));
                }}
              >
                × Remove
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="form-section">
        <h4>Additional Notes</h4>
        
        <div className="form-group">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="4"
            placeholder="Additional information about this family member..."
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : (member ? 'Update Member' : 'Add Member')}
        </button>
      </div>
    </form>
  );
}
