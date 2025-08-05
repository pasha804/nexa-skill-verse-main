
import React from 'react';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

interface FilterControlsProps {
  filters: {
    skillType: string;
    connectionType: string;
  };
  onFilterChange: (filterType: 'skillType' | 'connectionType', value: string) => void;
}

const FilterControls = ({ filters, onFilterChange }: FilterControlsProps) => {
  // Ensure we always have valid non-empty values
  const safeSkillType = filters.skillType || 'all';
  const safeConnectionType = filters.connectionType || 'all';
  
  // Ensure the filter change callback never receives empty strings
  const handleFilterChange = (filterType: 'skillType' | 'connectionType', value: string) => {
    if (!value) {
      value = 'all'; // Default fallback value
    }
    onFilterChange(filterType, value);
  };

  return (
    <div className="flex gap-2 mt-2 sm:mt-0">
      <Select 
        value={safeSkillType} 
        onValueChange={(value) => handleFilterChange('skillType', value)}
      >
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="Skill match" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Skills</SelectItem>
          <SelectItem value="complementary">Complementary</SelectItem>
          <SelectItem value="similar">Similar to mine</SelectItem>
          <SelectItem value="mentorship">Mentorship potential</SelectItem>
        </SelectContent>
      </Select>
      
      <Select 
        value={safeConnectionType} 
        onValueChange={(value) => handleFilterChange('connectionType', value)}
      >
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="Connection type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="mutual">Mutual connections</SelectItem>
          <SelectItem value="industry">Same industry</SelectItem>
          <SelectItem value="event">From events</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default FilterControls;
