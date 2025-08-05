
/**
 * Typing Indicator Component
 * 
 * Purpose: Shows when users are typing in real-time
 */

import React from 'react';

interface TypingIndicatorProps {
  typingText: string;
}

const TypingIndicator: React.FC<TypingIndicatorProps> = ({ typingText }) => {
  if (!typingText) return null;

  return (
    <div className="flex items-center gap-2 px-4 py-2 text-xs text-electric-blue">
      <div className="flex gap-1">
        <div className="w-1 h-1 bg-electric-blue rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-1 h-1 bg-electric-blue rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-1 h-1 bg-electric-blue rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
      <span>{typingText}</span>
    </div>
  );
};

export default TypingIndicator;
