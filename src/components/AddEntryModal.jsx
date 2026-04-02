import { useState } from 'react';
import MemberForm from './MemberForm';
import FamilyForm from './FamilyForm';
import './AddEntryModal.css';

export default function AddEntryModal({ 
  isOpen, 
  onClose, 
  mode = 'member', // 'member' or 'family'
  families = [],
  onAddMember,
  onAddFamily,
  editingMember = null,
  editingFamily = null,
  onUpdateMember,
  onUpdateFamily
}) {
  const [activeTab, setActiveTab] = useState(mode);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleMemberSubmit = async (memberData, imageFile) => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (editingMember) {
        await onUpdateMember(editingMember.id, memberData, imageFile);
      } else {
        await onAddMember(memberData, imageFile);
      }
      onClose();
    } catch (err) {
      console.error('Error saving member:', err);
      setError(err.message || 'Failed to save member. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFamilySubmit = async (familyData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (editingFamily) {
        await onUpdateFamily(editingFamily.id, familyData);
      } else {
        await onAddFamily(familyData);
      }
      onClose();
    } catch (err) {
      console.error('Error saving family:', err);
      setError(err.message || 'Failed to save family. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setError(null);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-container" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>
            {editingMember ? 'Edit Family Member' : 
             editingFamily ? 'Edit Family' :
             'Add New Entry'}
          </h2>
          <button className="modal-close" onClick={handleClose}>
            &times;
          </button>
        </div>

        {!editingMember && !editingFamily && (
          <div className="modal-tabs">
            <button 
              className={`tab ${activeTab === 'member' ? 'active' : ''}`}
              onClick={() => setActiveTab('member')}
            >
              <span className="tab-icon">👤</span>
              Family Member
            </button>
            <button 
              className={`tab ${activeTab === 'family' ? 'active' : ''}`}
              onClick={() => setActiveTab('family')}
            >
              <span className="tab-icon">🏠</span>
              Family
            </button>
          </div>
        )}

        <div className="modal-content">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {editingFamily ? (
            <FamilyForm 
              family={editingFamily}
              onSubmit={handleFamilySubmit}
              onCancel={handleClose}
              isLoading={isLoading}
            />
          ) : editingMember ? (
            <MemberForm 
              member={editingMember}
              families={families}
              onSubmit={handleMemberSubmit}
              onCancel={handleClose}
              isLoading={isLoading}
            />
          ) : activeTab === 'family' ? (
            <FamilyForm 
              onSubmit={handleFamilySubmit}
              onCancel={handleClose}
              isLoading={isLoading}
            />
          ) : (
            <MemberForm 
              families={families}
              onSubmit={handleMemberSubmit}
              onCancel={handleClose}
              isLoading={isLoading}
            />
          )}
        </div>
      </div>
    </div>
  );
}
