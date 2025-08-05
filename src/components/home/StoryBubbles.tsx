import React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useUser } from '@/context/UserContext';

/**
 * StoryBubbles Component
 * 
 * Purpose: Displays a horizontal scrollable list of user stories
 * Features:
 * - Shows current user's story with add functionality
 * - Displays other users' stories with view functionality  
 * - Horizontal scroll with navigation arrows
 * - Visual indicators for new/viewed stories
 * - Tooltips with user information
 * - Click handlers for story interaction
 * - Smooth scrolling behavior
 * - Clean layout without circular line decorations
 * 
 * Used in: Home page as a story feed component
 * Updated: Removed circular lines, added smooth scrolling
 */

interface StoryUser {
  id: string;
  name: string;
  avatar: string;
  initials: string;
  hasNewStory: boolean;
  viewed: boolean;
  skills: string[];
}

interface StoryBubblesProps {
  className?: string;
}

const StoryBubbles: React.FC<StoryBubblesProps> = ({ className }) => {
  const { currentUser } = useUser();
  
  // Mock story data with current user integrated
  // In a real app, this would come from an API
  const stories: StoryUser[] = [
    {
      id: 'your-story',
      name: currentUser?.fullName || 'Your Story',
      avatar: currentUser?.avatar || '',
      initials: currentUser?.fullName?.split(' ').map(n => n[0]).join('').toUpperCase() || 'YS',
      hasNewStory: false,
      viewed: false,
      skills: []
    },
    {
      id: '1',
      name: 'Jamie Wilson',
      avatar: '',
      initials: 'JW',
      hasNewStory: true,
      viewed: false,
      skills: ['UI Design']
    },
    {
      id: '2',
      name: 'Morgan Chen',
      avatar: '',
      initials: 'MC',
      hasNewStory: true,
      viewed: true,
      skills: ['Product']
    },
    {
      id: '3',
      name: 'Taylor Ramirez',
      avatar: '',
      initials: 'TR',
      hasNewStory: true,
      viewed: false,
      skills: ['React']
    },
    {
      id: '4',
      name: 'Alex Johnson',
      avatar: '',
      initials: 'AJ',
      hasNewStory: true,
      viewed: false,
      skills: ['Python']
    },
    {
      id: '5',
      name: 'Jordan Smith',
      avatar: '',
      initials: 'JS',
      hasNewStory: true,
      viewed: true,
      skills: ['Marketing']
    },
    {
      id: '6',
      name: 'Casey Brown',
      avatar: '',
      initials: 'CB',
      hasNewStory: true,
      viewed: false,
      skills: ['UX Design']
    }
  ];

  // Ref for scroll container to enable programmatic scrolling
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);
  
  // Smooth scroll left function
  const scrollLeft = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };
  
  // Smooth scroll right function
  const scrollRight = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  // Handle story click events
  const handleStoryClick = (story: StoryUser) => {
    if (story.id === 'your-story') {
      // Handle creating a story for current user
      console.log('Create story for:', story.name);
    } else {
      // Handle viewing someone else's story
      console.log('View story from:', story.name);
    }
  };

  return (
    <div className={cn("relative no-circle-lines", className)}>
      <div className="flex items-center">
        {/* Left navigation arrow */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="absolute left-0 z-10 bg-charcoal/50 backdrop-blur-sm hover:bg-charcoal/70 text-white rounded-full shadow-lg hidden md:flex transition-all duration-300"
          onClick={scrollLeft}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        {/* Horizontal scrollable story container with smooth scrolling */}
        <div 
          className="flex space-x-4 overflow-x-auto py-4 px-2 scrollbar-none scroll-smooth"
          ref={scrollAreaRef}
        >
          {stories.map((story) => (
            <Tooltip key={story.id}>
              <TooltipTrigger asChild>
                <div 
                  className="flex flex-col items-center space-y-2 cursor-pointer transition-transform duration-300 hover:scale-105"
                  onClick={() => handleStoryClick(story)}
                >
                  {/* Story avatar with clean visual indicators */}
                  <div 
                    className={cn(
                      "relative rounded-full p-[2px] transition-all duration-300",
                      story.id === 'your-story' ? "bg-white/20" : 
                        story.hasNewStory && !story.viewed 
                          ? "bg-gradient-to-br from-electric-blue via-neon-green to-electric-blue" 
                          : "bg-white/30"
                    )}
                  >
                    {/* Current user's story with add button */}
                    {story.id === 'your-story' ? (
                      <div className="relative">
                        <Avatar className="h-16 w-16 border-2 border-charcoal">
                          <AvatarImage src={story.avatar} />
                          <AvatarFallback className="bg-deep-gray text-white">
                            {story.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute bottom-0 right-0 bg-electric-blue rounded-full p-1 border-2 border-charcoal transition-transform duration-300 hover:scale-110">
                          <Plus className="h-3 w-3 text-black" />
                        </div>
                      </div>
                    ) : (
                      // Other users' story avatars
                      <Avatar className="h-16 w-16 border-2 border-charcoal">
                        <AvatarImage src={story.avatar} />
                        <AvatarFallback className="bg-deep-gray text-white">
                          {story.initials}
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                  
                  {/* User name display - shows first name for current user */}
                  <span className="text-xs text-light-gray truncate max-w-[70px] text-center">
                    {story.id === 'your-story' ? (currentUser?.fullName?.split(' ')[0] || 'Your Story') : story.name}
                  </span>
                  
                  {/* Skill display if available */}
                  {story.skills[0] && (
                    <span className="text-xs text-electric-blue truncate max-w-[70px] text-center -mt-1">
                      {story.skills[0]}
                    </span>
                  )}
                </div>
              </TooltipTrigger>
              
              {/* Tooltip with additional user information */}
              <TooltipContent side="bottom">
                <p>{story.name}'s Story</p>
                {story.skills.length > 0 && (
                  <p className="text-xs text-muted-gray">Skills: {story.skills.join(', ')}</p>
                )}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
        
        {/* Right navigation arrow */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="absolute right-0 z-10 bg-charcoal/50 backdrop-blur-sm hover:bg-charcoal/70 text-white rounded-full shadow-lg hidden md:flex transition-all duration-300"
          onClick={scrollRight}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default StoryBubbles;
