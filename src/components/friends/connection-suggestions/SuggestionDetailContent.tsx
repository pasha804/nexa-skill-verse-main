
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { UserPlus } from 'lucide-react';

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

interface SuggestionDetailContentProps {
  suggestion: SuggestionType;
  onConnect: (id: string) => void;
}

export const SuggestionDetailContent = ({ suggestion, onConnect }: SuggestionDetailContentProps) => {
  const [connectMessage, setConnectMessage] = useState("");

  return (
    <div className="p-4">
      <div className="flex items-center gap-4 mb-6">
        <Avatar className="h-16 w-16">
          <AvatarImage src={suggestion.avatar} alt={suggestion.name} />
          <AvatarFallback>{suggestion.name.substring(0, 2)}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="text-xl font-semibold">{suggestion.name}</h3>
          <div className="flex flex-wrap gap-1 mt-1">
            {suggestion.skills.map(skill => (
              <Badge key={skill} variant="secondary">{skill}</Badge>
            ))}
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-muted-foreground">WHY WE SUGGEST THIS CONNECTION</h4>
          <p className="mt-1">{suggestion.reason}</p>
        </div>
        
        <div>
          <h4 className="text-sm font-medium text-muted-foreground">POTENTIAL COLLABORATION AREAS</h4>
          <p className="mt-1">{suggestion.potentialCollaboration}</p>
        </div>
        
        <div>
          <h4 className="text-sm font-medium text-muted-foreground">ACTIVITY OVERLAP</h4>
          <p className="mt-1">{suggestion.activityOverlap}</p>
        </div>
        
        <div>
          <h4 className="text-sm font-medium text-muted-foreground">MUTUAL CONNECTIONS</h4>
          <p className="mt-1">
            {suggestion.mutualFriends > 0 
              ? `${suggestion.mutualFriends} mutual connection${suggestion.mutualFriends !== 1 ? 's' : ''}`
              : 'No mutual connections yet'
            }
          </p>
        </div>
      </div>
      
      <div className="mt-6">
        <h4 className="text-sm font-medium mb-2">Add a personalized message:</h4>
        <Textarea 
          placeholder="Hi! I'd like to connect because..." 
          value={connectMessage}
          onChange={(e) => setConnectMessage(e.target.value)}
          className="mb-4"
        />
        <div className="flex gap-3">
          <Button 
            className="flex-1" 
            onClick={() => onConnect(suggestion.id)}
          >
            <UserPlus className="h-4 w-4 mr-2" />
            Send Connection Request
          </Button>
          <Button variant="outline">
            Not Interested
          </Button>
        </div>
      </div>
    </div>
  );
};
