
import React, { useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { toast } from 'sonner';

// Import refactored components
import FilterControls from './connection-suggestions/FilterControls';
import SuggestionCarouselCard from './connection-suggestions/SuggestionCarouselCard';
import SuggestionGridCard from './connection-suggestions/SuggestionGridCard';
import EmptySuggestions from './connection-suggestions/EmptySuggestions';
import { SuggestionType } from './connection-suggestions/types';

// Mock data for connection suggestions
const mockSuggestions = [
  {
    id: '1',
    name: 'Riley Cooper',
    avatar: 'https://i.pravatar.cc/150?img=9',
    skills: ['React', 'Node.js', 'GraphQL'],
    reason: 'Skills complementarity',
    mutualFriends: 3,
    potentialCollaboration: 'Full-stack web development projects',
    activityOverlap: 'Both active in React community forums',
  },
  {
    id: '2',
    name: 'Sam Patel',
    avatar: 'https://i.pravatar.cc/150?img=10',
    skills: ['UI Design', 'User Research', 'Prototyping'],
    reason: 'Your technical skills + their design expertise',
    mutualFriends: 5,
    potentialCollaboration: 'App design and development',
    activityOverlap: 'Both interested in accessibility',
  },
  {
    id: '3',
    name: 'Quinn Johnson',
    avatar: 'https://i.pravatar.cc/150?img=11',
    skills: ['Project Management', 'Agile', 'Leadership'],
    reason: 'They could help organize your technical projects',
    mutualFriends: 2,
    potentialCollaboration: 'Startup ventures',
    activityOverlap: 'Both attended TechConf 2023',
  },
  {
    id: '4',
    name: 'Jordan Smith',
    avatar: 'https://i.pravatar.cc/150?img=12',
    skills: ['Data Science', 'Python', 'Machine Learning'],
    reason: 'Complement your frontend skills with AI capabilities',
    mutualFriends: 0,
    potentialCollaboration: 'Smart web applications',
    activityOverlap: 'Both interested in AI-enhanced UIs',
  },
  {
    id: '5',
    name: 'Avery Williams',
    avatar: 'https://i.pravatar.cc/150?img=13',
    skills: ['Content Strategy', 'SEO', 'Copywriting'],
    reason: 'They can help market what you build',
    mutualFriends: 1,
    potentialCollaboration: 'Building your personal brand',
    activityOverlap: 'Both active on tech Twitter',
  },
];

const ConnectionSuggestions = () => {
  const [visibleSuggestions, setVisibleSuggestions] = useState<SuggestionType[]>(mockSuggestions);
  // Ensure initial state has non-empty values for both filters
  const [suggestionFilters, setSuggestionFilters] = useState({
    skillType: 'all',  // Explicit non-empty default value
    connectionType: 'all'  // Explicit non-empty default value
  });

  const handleFilterChange = (filterType: 'skillType' | 'connectionType', value: string) => {
    // Double-ensure we never set empty string values
    const newValue = value || 'all';
    console.log(`Filter changed: ${filterType} = ${newValue}`); // Debug log
    setSuggestionFilters({
      ...suggestionFilters, 
      [filterType]: newValue
    });
    // In a real app, you'd apply the filters to fetch new suggestions
  };

  const handleConnect = (id: string) => {
    toast.success("Connection request sent!");
    // In a real app, you'd make an API call and update the state
    setVisibleSuggestions(visibleSuggestions.filter(s => s.id !== id));
  };
  
  const handleNotInterested = (id: string) => {
    toast.info("You won't see this suggestion again");
    setVisibleSuggestions(visibleSuggestions.filter(s => s.id !== id));
  };

  const handleSeeMore = (id: string) => {
    toast.info("Finding more connections like this");
    // In a real app, you'd fetch more similar suggestions
  };

  const handleRefreshSuggestions = () => {
    setVisibleSuggestions(mockSuggestions);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h2 className="text-2xl font-semibold">People You Might Know</h2>
        <FilterControls 
          filters={suggestionFilters} 
          onFilterChange={handleFilterChange} 
        />
      </div>
      
      {visibleSuggestions.length === 0 ? (
        <EmptySuggestions onRefresh={handleRefreshSuggestions} />
      ) : (
        <>
          <Carousel className="w-full mb-10">
            <CarouselContent>
              {visibleSuggestions.map(suggestion => (
                <CarouselItem key={suggestion.id} className="md:basis-1/2 lg:basis-1/3">
                  <SuggestionCarouselCard
                    suggestion={suggestion}
                    onConnect={handleConnect}
                    onNotInterested={handleNotInterested}
                    onSeeMore={handleSeeMore}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
          
          <h2 className="text-xl font-semibold mb-4">Detailed View</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleSuggestions.slice(0, 4).map(suggestion => (
              <SuggestionGridCard
                key={suggestion.id}
                suggestion={suggestion}
                onConnect={handleConnect}
                onDismiss={handleNotInterested}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ConnectionSuggestions;
