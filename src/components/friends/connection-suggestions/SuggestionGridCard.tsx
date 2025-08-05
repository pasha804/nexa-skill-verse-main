
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { UserPlus, X } from 'lucide-react';

interface SuggestionType {
  id: string;
  name: string;
  avatar: string;
  skills: string[];
  reason: string;
  potentialCollaboration: string;
  mutualFriends?: number;
}

interface SuggestionGridCardProps {
  suggestion: SuggestionType;
  onConnect: (id: string) => void;
  onDismiss: (id: string) => void;
}

const SuggestionGridCard = ({ 
  suggestion, 
  onConnect, 
  onDismiss 
}: SuggestionGridCardProps) => {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-14 w-14">
            <AvatarImage src={suggestion.avatar} alt={suggestion.name} />
            <AvatarFallback>{suggestion.name.substring(0, 2)}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <h3 className="font-medium text-lg">{suggestion.name}</h3>
            
            <div className="flex flex-wrap gap-1 mt-1">
              {suggestion.skills.map(skill => (
                <Badge key={skill} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
            </div>
            
            <p className="text-sm mt-3">
              <span className="font-medium">Why connect:</span> {suggestion.reason}
            </p>
            
            <p className="text-sm mt-2">
              <span className="font-medium">Collaborate on:</span> {suggestion.potentialCollaboration}
            </p>
            
            <div className="flex justify-between mt-4">
              <Button 
                variant="outline"
                size="sm"
                onClick={() => onDismiss(suggestion.id)}
                className="text-muted-foreground"
              >
                <X className="h-4 w-4 mr-1" />
                Dismiss
              </Button>
              
              <Button 
                size="sm"
                onClick={() => onConnect(suggestion.id)}
              >
                <UserPlus className="h-4 w-4 mr-1" />
                Connect
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SuggestionGridCard;
