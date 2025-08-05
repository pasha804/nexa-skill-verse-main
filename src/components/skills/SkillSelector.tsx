
/**
 * SkillSelector Component
 * 
 * Purpose: Allows users to select and manage their skills during signup and profile editing
 * Features:
 * - Fully responsive grid layout that prevents text overlap on all devices
 * - Common skills selection with proper button styling
 * - Custom skill addition with validation
 * - Skill level selection (beginner to expert) with responsive stacked design
 * - Category-based skill organization
 * - Real-time skill management with add/remove functionality
 * 
 * Responsive Design:
 * - Mobile (320px+): Single column layout with full-width stacked level buttons
 * - Small Mobile (375px+): Improved spacing and button sizing
 * - Tablet (640px+): Two column layout with optimized button grid
 * - Desktop (1024px+): Three column layout with full button text
 * - All text properly wrapped and sized for readability
 */

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Skill } from './SkillList';
import { PlusCircleIcon } from 'lucide-react';
import { toast } from 'sonner';
import SkillBadge from './SkillBadge';

const SKILL_CATEGORIES = [
  'programming',
  'design',
  'marketing',
  'management',
  'business',
  'finance',
  'writing',
  'art',
  'music',
  'education',
  'science',
  'engineering',
  'other'
];

const COMMON_SKILLS = [
  { name: "JavaScript", category: "programming" },
  { name: "React", category: "programming" },
  { name: "UX Design", category: "design" },
  { name: "Marketing", category: "marketing" },
  { name: "Project Management", category: "management" },
  { name: "Content Writing", category: "writing" },
  { name: "Data Science", category: "science" },
  { name: "Graphic Design", category: "design" },
  { name: "Node.js", category: "programming" },
  { name: "Python", category: "programming" },
];

interface SkillSelectorProps {
  selectedSkills: Skill[];
  onAddSkill: (skill: Skill) => void;
  onRemoveSkill: (id: string) => void;
}

const SkillSelector: React.FC<SkillSelectorProps> = ({
  selectedSkills,
  onAddSkill,
  onRemoveSkill
}) => {
  const [customSkill, setCustomSkill] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('programming');
  const [selectedLevel, setSelectedLevel] = useState<'beginner' | 'intermediate' | 'advanced' | 'expert'>('beginner');

  const handleAddCommonSkill = (skillName: string, category: string) => {
    // Check if skill already exists by name (case insensitive)
    if (selectedSkills.some(s => s.name.toLowerCase() === skillName.toLowerCase())) {
      toast.error('This skill is already added');
      return;
    }
    
    const newSkill: Skill = {
      id: `skill-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: skillName,
      category,
      level: selectedLevel,
    };
    
    onAddSkill(newSkill);
  };
  
  const handleAddCustomSkill = () => {
    if (!customSkill.trim()) {
      toast.error('Please enter a skill name');
      return;
    }
    
    // Check if skill already exists by name (case insensitive)
    if (selectedSkills.some(s => s.name.toLowerCase() === customSkill.trim().toLowerCase())) {
      toast.error('This skill is already added');
      return;
    }
    
    const newSkill: Skill = {
      id: `skill-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: customSkill.trim(),
      category: selectedCategory,
      level: selectedLevel,
    };
    
    onAddSkill(newSkill);
    setCustomSkill('');
  };

  return (
    <div className="space-y-4 sm:space-y-6 w-full max-w-4xl mx-auto">
      {/* Selected Skills Display */}
      <div className="w-full">
        <Label className="text-sm font-semibold text-muted-gray uppercase mb-3 block">Your Skills</Label>
        <div className="flex flex-wrap gap-2 mb-4 min-h-[3rem]">
          {selectedSkills.length > 0 ? (
            selectedSkills.map(skill => (
              <SkillBadge
                key={skill.id}
                name={skill.name}
                level={skill.level}
                category={skill.category}
                onClick={() => onRemoveSkill(skill.id)}
                className="cursor-pointer hover:scale-105 transition-transform text-xs sm:text-sm"
              />
            ))
          ) : (
            <div className="text-sm text-muted-gray italic p-4 text-center w-full border border-dashed border-white/10 rounded-lg">
              No skills added yet. Select from common skills below or add your own.
            </div>
          )}
        </div>
      </div>

      {/* Common Skills Section */}
      <div className="w-full">
        <Label className="text-sm font-semibold text-muted-gray uppercase mb-3 block">Common Skills</Label>
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3">
          {COMMON_SKILLS.map((skill) => (
            <Button 
              key={skill.name} 
              variant="outline" 
              className="border-white/10 text-white hover:border-electric-blue hover:text-electric-blue justify-start text-left h-auto py-2 px-3 text-xs sm:text-sm whitespace-normal break-words min-h-[2.5rem]"
              onClick={() => handleAddCommonSkill(skill.name, skill.category)}
              type="button"
            >
              <PlusCircleIcon size={14} className="mr-2 flex-shrink-0 mt-0.5" />
              <span className="break-words leading-tight">{skill.name}</span>
            </Button>
          ))}
        </div>
      </div>
      
      {/* Custom Skill Addition */}
      <div className="space-y-3 w-full">
        <Label htmlFor="customSkill" className="text-sm font-semibold text-muted-gray uppercase">Add Custom Skill</Label>
        <div className="flex flex-col sm:flex-row gap-2 w-full">
          <Input
            id="customSkill"
            value={customSkill}
            onChange={(e) => setCustomSkill(e.target.value)}
            placeholder="Enter skill name"
            className="glass-input text-white flex-1 min-w-0"
          />
          <Button 
            variant="outline" 
            className="border-electric-blue text-electric-blue hover:bg-electric-blue/10 px-4 sm:px-6 w-full sm:w-auto"
            onClick={handleAddCustomSkill}
            type="button"
          >
            Add
          </Button>
        </div>
      </div>
      
      {/* Skill Configuration */}
      <div className="grid gap-4 w-full">
        {/* Category Selection */}
        <div className="space-y-2 w-full">
          <Label htmlFor="skillCategory" className="text-sm font-medium text-white">Skill Category</Label>
          <select
            id="skillCategory"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="glass-input text-white w-full h-10 rounded-md px-3 bg-transparent border border-white/10 text-sm"
          >
            {SKILL_CATEGORIES.map(category => (
              <option key={category} value={category} className="bg-charcoal text-white">
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>
        
        {/* Skill Level Selection - Fully Responsive */}
        <div className="space-y-3 w-full">
          <Label className="text-sm font-medium text-white">Select Your Level</Label>
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-2 w-full">
            {["beginner", "intermediate", "advanced", "expert"].map((level) => (
              <label key={level} className="w-full">
                <input 
                  type="radio" 
                  name="level" 
                  value={level} 
                  checked={selectedLevel === level}
                  onChange={() => setSelectedLevel(level as any)}
                  className="sr-only peer" 
                />
                <div className="text-center p-3 border border-white/10 rounded-md peer-checked:border-electric-blue peer-checked:bg-electric-blue/10 text-xs sm:text-sm cursor-pointer transition-all hover:border-white/20 min-h-[3rem] flex items-center justify-center w-full">
                  <span className="truncate px-1 font-medium">
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillSelector;
