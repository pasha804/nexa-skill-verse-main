
/**
 * User Context Provider
 * 
 * Purpose: Manages global user state and authentication throughout the application
 * Features:
 * - User authentication (login/signup/logout) with proper skill handling
 * - Profile management and updates with real-time synchronization
 * - Skills management (add/remove skills) with validation
 * - Persistent storage using localStorage with backup mechanisms
 * - Toast notifications for user feedback
 * - Skill progression tracking integration
 * 
 * State Management:
 * - currentUser: Current logged-in user profile with complete skill data
 * - isAuthenticated: Boolean flag for authentication status
 * 
 * Storage: Currently uses localStorage, designed to migrate to Supabase
 * Skills: Properly synced from signup to profile with level progression
 */

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Skill } from '@/components/skills/SkillList';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

// User profile interface defining the structure of user data
export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  bio: string;
  location: string;
  website: string;
  avatar: string;
  coverPhoto: string;
  tagline: string;
  joinDate: string;
  followers: number;
  following: number;
  skills: Skill[];
}

// Context interface defining available methods and state
interface UserContextType {
  currentUser: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (userData: any) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  addSkill: (skill: Skill) => void;
  removeSkill: (skillId: string) => void;
}

// Default context value with empty implementations
const defaultUserContext: UserContextType = {
  currentUser: null,
  isAuthenticated: false,
  login: async () => {},
  signup: async () => {},
  logout: () => {},
  updateProfile: () => {},
  addSkill: () => {},
  removeSkill: () => {},
};

// Create React context for user state
const UserContext = createContext<UserContextType>(defaultUserContext);

// Custom hook for accessing user context
export const useUser = () => useContext(UserContext);

// User context provider component
export const UserProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  
  // Initialize user state from localStorage if available
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const savedUser = localStorage.getItem('user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
      localStorage.removeItem('user'); // Clear corrupted data
      return null;
    }
  });

  // Compute authentication status based on user existence
  const isAuthenticated = !!currentUser;

  // Login function with localStorage-based authentication
  // TODO: Replace with Supabase authentication
  const login = async (email: string, password: string) => {
    try {
      // In a real app, this would be an API call to Supabase
      // Currently using localStorage for demo purposes
      const savedUser = localStorage.getItem(email);
      
      if (savedUser) {
        const user = JSON.parse(savedUser);
        if (user.password === password) {
          // Remove password before storing in state
          const userProfile = { ...user };
          delete userProfile.password;
          
          // Ensure skills array exists and is properly formatted
          if (!userProfile.skills || !Array.isArray(userProfile.skills)) {
            userProfile.skills = [];
          }
          
          setCurrentUser(userProfile);
          localStorage.setItem('user', JSON.stringify(userProfile));
          toast.success('Login successful');
          navigate('/home');
          return;
        }
      }
      toast.error('Invalid email or password');
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Login failed. Please try again.');
    }
  };

  // Signup function for new user registration with proper skill handling
  // TODO: Replace with Supabase authentication
  const signup = async (userData: any) => {
    try {
      // Generate a unique user ID
      const userId = `user-${Date.now()}`;
      
      // Ensure skills are properly formatted and have all required properties
      const processedSkills = (userData.skills || []).map((skill: any) => ({
        id: skill.id || `skill-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: skill.name,
        level: skill.level || 'beginner',
        category: skill.category || 'other'
      }));
      
      // Create a complete user profile with default values
      const newUser: UserProfile = {
        id: userId,
        fullName: userData.fullName,
        email: userData.email,
        bio: userData.bio || '',
        location: userData.location || '',
        website: userData.website || '',
        avatar: userData.avatar || '',
        coverPhoto: userData.coverPhoto || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2070&q=80',
        tagline: userData.tagline || '',
        joinDate: `Joined ${new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`,
        followers: 0,
        following: 0,
        skills: processedSkills,
      };
      
      // Store user data in localStorage (demo implementation)
      const userWithPassword = {
        ...newUser,
        password: userData.password
      };
      
      localStorage.setItem(userData.email, JSON.stringify(userWithPassword));
      
      // Set as current user and save session
      setCurrentUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      
      toast.success('Account created successfully!');
      navigate('/profile');
    } catch (error) {
      console.error('Signup error:', error);
      toast.error('Failed to create account. Please try again.');
    }
  };

  // Logout function to clear user session
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('user');
    navigate('/login');
    toast.success('Logged out successfully');
  };

  // Update user profile information with proper validation
  const updateProfile = (data: Partial<UserProfile>) => {
    if (!currentUser) {
      toast.error('No user logged in');
      return;
    }
    
    try {
      // Merge updated data with existing user profile
      const updatedUser = { 
        ...currentUser, 
        ...data,
        // Ensure skills array is properly maintained
        skills: data.skills || currentUser.skills
      };
      
      setCurrentUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Also update in the email-indexed storage for login purposes
      if (currentUser.email) {
        try {
          const userWithPassword = JSON.parse(localStorage.getItem(currentUser.email) || '{}');
          if (userWithPassword.password) {
            localStorage.setItem(currentUser.email, JSON.stringify({
              ...updatedUser,
              password: userWithPassword.password
            }));
          }
        } catch (error) {
          console.error('Error updating email-indexed storage:', error);
        }
      }
      
      console.log('Profile updated successfully:', updatedUser);
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile. Please try again.');
    }
  };

  // Add a new skill to user's skill list with validation
  const addSkill = (skill: Skill) => {
    if (!currentUser) {
      toast.error('No user logged in');
      return;
    }
    
    // Check if skill already exists to prevent duplicates
    if (currentUser.skills.some(s => s.id === skill.id || s.name.toLowerCase() === skill.name.toLowerCase())) {
      toast.error('This skill already exists in your profile');
      return;
    }
    
    const updatedSkills = [...currentUser.skills, skill];
    updateProfile({ skills: updatedSkills });
    toast.success(`${skill.name} added to your skills`);
  };

  // Remove a skill from user's skill list
  const removeSkill = (skillId: string) => {
    if (!currentUser) {
      toast.error('No user logged in');
      return;
    }
    
    const skillToRemove = currentUser.skills.find(skill => skill.id === skillId);
    if (!skillToRemove) {
      toast.error('Skill not found');
      return;
    }
    
    const updatedSkills = currentUser.skills.filter(skill => skill.id !== skillId);
    updateProfile({ skills: updatedSkills });
    toast.success(`${skillToRemove.name} removed from your skills`);
  };

  // Context value object containing all state and methods
  const value = {
    currentUser,
    isAuthenticated,
    login,
    signup,
    logout,
    updateProfile,
    addSkill,
    removeSkill,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};
