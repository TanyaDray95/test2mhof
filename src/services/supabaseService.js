import { supabase } from '../lib/supabase';

// Image upload helper
const uploadImage = async (file, folder = 'members') => {
  if (!file) return null;
  
  const fileName = `${folder}/${Date.now()}-${file.name}`;
  const { error } = await supabase.storage
    .from('family-images')
    .upload(fileName, file);
  
  if (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
  
  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('family-images')
    .getPublicUrl(fileName);
  
  return publicUrl;
};

// Family members operations
export const familyMembersService = {
  async getAll() {
    const { data, error } = await supabase
      .from('family_members')
      .select('*');
    
    if (error) {
      console.error('Error fetching family members:', error);
      throw error;
    }
    
    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from('family_members')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) {
      console.error('Error fetching family member:', error);
      throw error;
    }
    
    return data;
  },

  async getByFamily(familyId) {
    const { data, error } = await supabase
      .from('family_members')
      .select('*')
      .eq('family_id', familyId);
    
    if (error) {
      console.error('Error fetching family members:', error);
      throw error;
    }
    
    return data;
  },

  async create(member) {
    const { data, error } = await supabase
      .from('family_members')
      .insert(member)
      .select();
    
    if (error) {
      console.error('Error creating family member:', error);
      throw error;
    }
    
    return data;
  },

  async createWithImage(member, imageFile) {
    // Upload image first if provided
    let imageUrl = null;
    if (imageFile) {
      imageUrl = await uploadImage(imageFile, 'members');
    }
    
    // Create member with image URL
    const memberWithImage = {
      ...member,
      image_url: imageUrl
    };
    
    const { data, error } = await supabase
      .from('family_members')
      .insert(memberWithImage)
      .select();
    
    if (error) {
      console.error('Error creating family member:', error);
      throw error;
    }
    
    return data;
  },

  async update(id, updates) {
    const { data, error } = await supabase
      .from('family_members')
      .update(updates)
      .eq('id', id)
      .select();
    
    if (error) {
      console.error('Error updating family member:', error);
      throw error;
    }
    
    return data;
  },

  async updateWithImage(id, updates, imageFile) {
    // Upload new image first if provided
    let imageUrl = updates.image_url;
    if (imageFile) {
      imageUrl = await uploadImage(imageFile, 'members');
    }
    
    // Update member with image URL
    const memberWithImage = {
      ...updates,
      image_url: imageUrl
    };
    
    const { data, error } = await supabase
      .from('family_members')
      .update(memberWithImage)
      .eq('id', id)
      .select();
    
    if (error) {
      console.error('Error updating family member:', error);
      throw error;
    }
    
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from('family_members')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Error deleting family member:', error);
      throw error;
    }
  }
};

// Families operations
export const familiesService = {
  async getAll() {
    const { data, error } = await supabase
      .from('families')
      .select('*');
    
    if (error) {
      console.error('Error fetching families:', error);
      throw error;
    }
    
    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from('families')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) {
      console.error('Error fetching family:', error);
      throw error;
    }
    
    return data;
  },

  async create(family) {
    const { data, error } = await supabase
      .from('families')
      .insert(family)
      .select();
    
    if (error) {
      console.error('Error creating family:', error);
      throw error;
    }
    
    return data;
  },

  async update(id, updates) {
    const { data, error } = await supabase
      .from('families')
      .update(updates)
      .eq('id', id)
      .select();
    
    if (error) {
      console.error('Error updating family:', error);
      throw error;
    }
    
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from('families')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Error deleting family:', error);
      throw error;
    }
  }
};

// Test connection
export const testConnection = async () => {
  try {
    const { error } = await supabase
      .from('families')
      .select('count');
    
    if (error) {
      console.error('Supabase connection error:', error);
      return false;
    }
    
    console.log('Supabase connected successfully!');
    return true;
  } catch (err) {
    console.error('Supabase connection failed:', err);
    return false;
  }
};
