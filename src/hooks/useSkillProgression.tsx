
/**
 * useSkillProgression Hook
 * 
 * Purpose: Manages automatic skill level progression based on user activities
 * Features:
 * - Tracks user activities related to their skills
 * - Automatically upgrades skill levels based on activity points
 * - Provides notifications when skills level up
 * - Integrates with user context for persistent storage
 * 
 * Progression System:
 * - Beginner: 0-10 activity points
 * - Intermediate: 11-25 activity points  
 * - Advanced: 26-50 activity points
 * - Expert: 51+ activity points
 * 
 * Activities that increase skill points:
 * - Creating posts related to skills (+2 points)
 * - Sharing content (+1 point)
 * - Receiving likes on skill-related content (+1 point)
 * - Completing skill-related challenges (+3 points)
 */

import { useState, useCallback } from 'react';
import { useUser } from '@/context/UserContext';
import { Skill } from '@/components/skills/SkillList';
import { toast } from 'sonner';

interface SkillActivity {
  skillName: string;
  activityType: 'post' | 'share' | 'like' | 'challenge' | 'custom';
  points: number;
  timestamp: number;
}

interface SkillProgress {
  [skillName: string]: {
    points: number;
    activities: SkillActivity[];
  };
}

const LEVEL_THRESHOLDS = {
  beginner: { min: 0, max: 10 },
  intermediate: { min: 11, max: 25 },
  advanced: { min: 26, max: 50 },
  expert: { min: 51, max: Infinity }
};

const ACTIVITY_POINTS = {
  post: 2,
  share: 1,
  like: 1,
  challenge: 3,
  custom: 1
};

export const useSkillProgression = () => {
  const { currentUser, updateProfile } = useUser();
  const [skillProgress, setSkillProgress] = useState<SkillProgress>(() => {
    // Load existing progress from localStorage
    const saved = localStorage.getItem(`skillProgress_${currentUser?.id}`);
    return saved ? JSON.parse(saved) : {};
  });

  // Determine skill level based on points
  const getSkillLevel = useCallback((points: number): 'beginner' | 'intermediate' | 'advanced' | 'expert' => {
    if (points >= LEVEL_THRESHOLDS.expert.min) return 'expert';
    if (points >= LEVEL_THRESHOLDS.advanced.min) return 'advanced';
    if (points >= LEVEL_THRESHOLDS.intermediate.min) return 'intermediate';
    return 'beginner';
  }, []);

  // Add activity points for a skill
  const addSkillActivity = useCallback((skillName: string, activityType: keyof typeof ACTIVITY_POINTS, customPoints?: number) => {
    if (!currentUser) return;

    const points = customPoints || ACTIVITY_POINTS[activityType];
    const activity: SkillActivity = {
      skillName,
      activityType,
      points,
      timestamp: Date.now()
    };

    setSkillProgress(prev => {
      const updated = {
        ...prev,
        [skillName]: {
          points: (prev[skillName]?.points || 0) + points,
          activities: [...(prev[skillName]?.activities || []), activity]
        }
      };

      // Save to localStorage
      localStorage.setItem(`skillProgress_${currentUser.id}`, JSON.stringify(updated));

      // Check for level up
      const newLevel = getSkillLevel(updated[skillName].points);
      const currentSkill = currentUser.skills.find(s => s.name.toLowerCase() === skillName.toLowerCase());
      
      if (currentSkill && currentSkill.level !== newLevel) {
        // Update the skill level in user profile
        const updatedSkills = currentUser.skills.map(skill => 
          skill.name.toLowerCase() === skillName.toLowerCase() 
            ? { ...skill, level: newLevel }
            : skill
        );

        updateProfile({ skills: updatedSkills });

        // Show level up notification
        toast.success(`🎉 ${skillName} leveled up to ${newLevel}!`, {
          duration: 5000,
        });
      }

      return updated;
    });
  }, [currentUser, updateProfile, getSkillLevel]);

  // Add multiple activities at once
  const addMultipleActivities = useCallback((activities: Array<{ skillName: string; activityType: keyof typeof ACTIVITY_POINTS; customPoints?: number }>) => {
    activities.forEach(activity => {
      addSkillActivity(activity.skillName, activity.activityType, activity.customPoints);
    });
  }, [addSkillActivity]);

  // Get progress for a specific skill
  const getSkillProgress = useCallback((skillName: string) => {
    const progress = skillProgress[skillName];
    if (!progress) return { points: 0, level: 'beginner' as const, activities: [] };

    return {
      points: progress.points,
      level: getSkillLevel(progress.points),
      activities: progress.activities,
      nextLevelPoints: getNextLevelThreshold(progress.points)
    };
  }, [skillProgress, getSkillLevel]);

  // Get points needed for next level
  const getNextLevelThreshold = useCallback((currentPoints: number) => {
    if (currentPoints < LEVEL_THRESHOLDS.intermediate.min) return LEVEL_THRESHOLDS.intermediate.min;
    if (currentPoints < LEVEL_THRESHOLDS.advanced.min) return LEVEL_THRESHOLDS.advanced.min;
    if (currentPoints < LEVEL_THRESHOLDS.expert.min) return LEVEL_THRESHOLDS.expert.min;
    return null; // Already at expert level
  }, []);

  // Get all user skill progress
  const getAllSkillProgress = useCallback(() => {
    if (!currentUser) return [];

    return currentUser.skills.map(skill => ({
      ...skill,
      progress: getSkillProgress(skill.name)
    }));
  }, [currentUser, getSkillProgress]);

  // Reset progress for a skill
  const resetSkillProgress = useCallback((skillName: string) => {
    if (!currentUser) return;

    setSkillProgress(prev => {
      const updated = { ...prev };
      delete updated[skillName];
      localStorage.setItem(`skillProgress_${currentUser.id}`, JSON.stringify(updated));
      return updated;
    });
  }, [currentUser]);

  return {
    addSkillActivity,
    addMultipleActivities,
    getSkillProgress,
    getAllSkillProgress,
    resetSkillProgress,
    skillProgress
  };
};

export default useSkillProgression;
