
import React from 'react';
import { Button } from '@/components/ui/button';

interface EmptySuggestionsProps {
  onRefresh: () => void;
}

const EmptySuggestions = ({ onRefresh }: EmptySuggestionsProps) => {
  return (
    <div className="text-center p-8 border rounded-lg">
      <p className="text-muted-foreground">No more suggestions at the moment</p>
      <Button onClick={onRefresh} className="mt-4">
        Refresh Suggestions
      </Button>
    </div>
  );
};

export default EmptySuggestions;
