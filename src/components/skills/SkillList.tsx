
import React from 'react';
import SkillBadge from './SkillBadge';
import { cn } from '@/lib/utils';

export interface Skill {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  category: string;
}

interface SkillListProps {
  skills: Skill[];
  className?: string;
  onSkillClick?: (skill: Skill) => void;
}

export function SkillList({ skills, className, onSkillClick }: SkillListProps) {
  if (skills.length === 0) {
    return (
      <div className="text-sm text-muted-gray italic">No skills added yet</div>
    );
  }
  
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {skills.map(skill => (
        <SkillBadge
          key={skill.id}
          name={skill.name}
          level={skill.level}
          category={skill.category}
          onClick={onSkillClick ? () => onSkillClick(skill) : undefined}
        />
      ))}
    </div>
  );
}

export default SkillList;
