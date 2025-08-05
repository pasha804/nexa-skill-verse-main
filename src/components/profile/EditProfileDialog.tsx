
/**
 * EditProfileDialog Component
 * 
 * Purpose: Provides a dialog interface for users to edit their profile information
 * Features:
 * - Profile picture upload with preview and validation
 * - Cover photo upload with preview functionality
 * - Form validation and submission with error handling
 * - Real-time profile updates with immediate feedback
 * - Toast notifications for user feedback
 * - Responsive design for all screen sizes
 * - Skills management integration
 * 
 * Used in: Profile page, Settings page
 * State: Manages form data, file upload states, and validation
 */

import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Camera, Upload, X } from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { toast } from 'sonner';
import SkillSelector from '@/components/skills/SkillSelector';
import { Skill } from '@/components/skills/SkillList';

interface EditProfileDialogProps {
  children: React.ReactNode;
}

const EditProfileDialog = ({ children }: EditProfileDialogProps) => {
  const { currentUser, updateProfile } = useUser();
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Form state management
  const [formData, setFormData] = useState({
    fullName: '',
    bio: '',
    location: '',
    website: '',
    tagline: '',
  });
  
  // Skills state
  const [skills, setSkills] = useState<Skill[]>([]);
  
  // File upload states
  const [avatarPreview, setAvatarPreview] = useState('');
  const [coverPreview, setCoverPreview] = useState('');

  // Initialize form data when dialog opens or user changes
  useEffect(() => {
    if (currentUser && open) {
      setFormData({
        fullName: currentUser.fullName || '',
        bio: currentUser.bio || '',
        location: currentUser.location || '',
        website: currentUser.website || '',
        tagline: currentUser.tagline || '',
      });
      setSkills(currentUser.skills || []);
      setAvatarPreview(currentUser.avatar || '');
      setCoverPreview(currentUser.coverPhoto || '');
    }
  }, [currentUser, open]);

  // Handle form input changes
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle avatar file upload with validation
  const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size should be less than 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setAvatarPreview(result);
    };
    reader.readAsDataURL(file);
  };

  // Handle cover photo file upload with validation
  const handleCoverUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    // Validate file size (10MB limit for cover photos)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('Image size should be less than 10MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setCoverPreview(result);
    };
    reader.readAsDataURL(file);
  };

  // Trigger file input click
  const triggerFileInput = (inputId: string) => {
    const input = document.getElementById(inputId) as HTMLInputElement;
    if (input) {
      input.click();
    }
  };

  // Handle skill addition
  const handleAddSkill = (skill: Skill) => {
    if (skills.some(s => s.id === skill.id || s.name.toLowerCase() === skill.name.toLowerCase())) {
      toast.error('This skill is already added');
      return;
    }
    setSkills(prev => [...prev, skill]);
  };

  // Handle skill removal
  const handleRemoveSkill = (skillId: string) => {
    setSkills(prev => prev.filter(skill => skill.id !== skillId));
  };

  // Clear avatar image
  const clearAvatar = () => {
    setAvatarPreview('');
  };

  // Clear cover image
  const clearCover = () => {
    setCoverPreview('');
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Validate required fields
      if (!formData.fullName.trim()) {
        toast.error('Full name is required');
        return;
      }

      // Validate website URL if provided
      if (formData.website && formData.website.trim()) {
        const website = formData.website.trim();
        if (!website.startsWith('http://') && !website.startsWith('https://')) {
          // Auto-add https:// if no protocol is specified
          setFormData(prev => ({ ...prev, website: `https://${website}` }));
        }
      }

      // Update profile with new data including skills
      updateProfile({
        ...formData,
        avatar: avatarPreview,
        coverPhoto: coverPreview,
        skills: skills,
      });

      // Close dialog and show success message
      setOpen(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile. Please try again.');
      console.error('Profile update error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset form when dialog opens/closes
  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (!newOpen) {
      // Reset loading state when closing
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto glassmorphism border-white/10 no-circle-lines">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-white">Edit Profile</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Cover Photo Section */}
          <div className="relative">
            <Label className="text-sm font-medium text-white mb-2 block">Cover Photo</Label>
            <div 
              className="relative h-32 bg-gradient-to-r from-electric-blue/20 to-neon-green/20 rounded-lg overflow-hidden cursor-pointer group"
              onClick={() => triggerFileInput('cover-upload')}
            >
              {coverPreview ? (
                <>
                  <img 
                    src={coverPreview} 
                    alt="Cover preview" 
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      clearCover();
                    }}
                    className="absolute top-2 right-2 bg-red-500 rounded-full p-1 hover:bg-red-600 transition-colors"
                  >
                    <X className="h-4 w-4 text-white" />
                  </button>
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Upload className="h-8 w-8 text-white mx-auto mb-2" />
                    <span className="text-white text-sm">Click to upload cover photo</span>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="h-8 w-8 text-white" />
              </div>
            </div>
            <input
              id="cover-upload"
              type="file"
              accept="image/*"
              onChange={handleCoverUpload}
              className="hidden"
            />
          </div>

          {/* Avatar Section */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-20 w-20 border-2 border-white/10">
                <AvatarImage src={avatarPreview} />
                <AvatarFallback className="bg-electric-blue/20 text-white text-lg">
                  {formData.fullName.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              <button
                type="button"
                onClick={() => triggerFileInput('avatar-upload')}
                className="absolute -bottom-1 -right-1 bg-electric-blue rounded-full p-1.5 hover:bg-electric-blue/90 transition-colors"
              >
                <Camera className="h-3 w-3 text-black" />
              </button>
              {avatarPreview && (
                <button
                  type="button"
                  onClick={clearAvatar}
                  className="absolute -top-1 -right-1 bg-red-500 rounded-full p-1 hover:bg-red-600 transition-colors"
                >
                  <X className="h-3 w-3 text-white" />
                </button>
              )}
            </div>
            <div className="flex-1">
              <Label className="text-sm font-medium text-white">Profile Picture</Label>
              <p className="text-xs text-muted-gray">Click the camera icon to upload a new photo</p>
            </div>
            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              className="hidden"
            />
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fullName" className="text-sm font-medium text-white">
                Full Name *
              </Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                className="glass-input text-white"
                placeholder="Enter your full name"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="location" className="text-sm font-medium text-white">
                Location
              </Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="glass-input text-white"
                placeholder="Enter your location"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="tagline" className="text-sm font-medium text-white">
              Tagline
            </Label>
            <Input
              id="tagline"
              value={formData.tagline}
              onChange={(e) => handleInputChange('tagline', e.target.value)}
              className="glass-input text-white"
              placeholder="A short tagline about yourself"
            />
          </div>

          <div>
            <Label htmlFor="bio" className="text-sm font-medium text-white">
              Bio
            </Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              className="glass-input text-white min-h-[100px]"
              placeholder="Tell us about yourself..."
              maxLength={500}
            />
            <p className="text-xs text-muted-gray mt-1 text-right">
              {formData.bio.length}/500 characters
            </p>
          </div>

          <div>
            <Label htmlFor="website" className="text-sm font-medium text-white">
              Website
            </Label>
            <Input
              id="website"
              value={formData.website}
              onChange={(e) => handleInputChange('website', e.target.value)}
              className="glass-input text-white"
              placeholder="https://yourwebsite.com"
              type="url"
            />
          </div>

          {/* Skills Section */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Manage Skills</h3>
            <SkillSelector
              selectedSkills={skills}
              onAddSkill={handleAddSkill}
              onRemoveSkill={handleRemoveSkill}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="border-white/10 text-white hover:bg-white/5"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-sm"
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfileDialog;
