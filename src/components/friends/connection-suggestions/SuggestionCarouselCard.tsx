
import React from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ThumbsDown, ThumbsUp, UserPlus, Info } from 'lucide-react';
import { SuggestionDetailContent } from './SuggestionDetailContent';

interface SuggestionType {
  id: string;
  name: string;
  avatar: string;
  skills: string[];
  reason: string;
  mutualFriends: number;
  potentialCollaboration: string;
  activityOverlap: string;
}

interface SuggestionCarouselCardProps {
  suggestion: SuggestionType;
  onConnect: (id: string) => void;
  onNotInterested: (id: string) => void;
  onSeeMore: (id: string) => void;
}

const SuggestionCarouselCard = ({ 
  suggestion, 
  onConnect, 
  onNotInterested, 
  onSeeMore 
}: SuggestionCarouselCardProps) => {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={suggestion.avatar} alt={suggestion.name} />
            <AvatarFallback>{suggestion.name.substring(0, 2)}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <h3 className="font-medium">{suggestion.name}</h3>
            
            <div className="flex flex-wrap gap-1 mt-1">
              {suggestion.skills.map(skill => (
                <Badge key={skill} variant="outline" className="text-xs">
                  {skill}
                </Badge>
              ))}
            </div>
            
            <div className="flex items-center gap-1 mt-2 text-sm">
              <Info className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground">Suggestion reason:</span>
            </div>
            <p className="text-sm mt-1">{suggestion.reason}</p>
            
            {suggestion.mutualFriends > 0 && (
              <p className="text-sm mt-2 text-muted-foreground">
                {suggestion.mutualFriends} mutual connection{suggestion.mutualFriends !== 1 && 's'}
              </p>
            )}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="px-6 pb-6 pt-0 flex flex-col gap-2">
        <div className="flex gap-2 w-full">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex-1">
                View Details
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Connection Details</DialogTitle>
                <DialogDescription>
                  Learn more about why we think you two would connect well
                </DialogDescription>
              </DialogHeader>
              <SuggestionDetailContent 
                suggestion={suggestion} 
                onConnect={onConnect} 
              />
            </DialogContent>
          </Dialog>
          
          <Button 
            className="flex-1"
            onClick={() => onConnect(suggestion.id)}
          >
            <UserPlus className="h-4 w-4 mr-2" />
            Connect
          </Button>
        </div>
        
        <div className="flex gap-2 w-full">
          <Button
            variant="ghost"
            size="sm"
            className="flex-1"
            onClick={() => onSeeMore(suggestion.id)}
          >
            <ThumbsUp className="h-4 w-4 mr-1" />
            See more like this
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 text-muted-foreground"
            onClick={() => onNotInterested(suggestion.id)}
          >
            <ThumbsDown className="h-4 w-4 mr-1" />
            Not interested
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default SuggestionCarouselCard;
