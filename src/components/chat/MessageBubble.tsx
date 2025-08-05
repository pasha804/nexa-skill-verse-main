
/**
 * Message Bubble Component
 * 
 * Purpose: Displays individual chat messages with delivery status and reactions
 * Features:
 * - Message status indicators
 * - Reaction support
 * - Reply functionality
 * - Edit indicators
 */

import React, { useState } from 'react';
import { ChatMessage, MessageReaction } from '@/types/chat';
import { useUser } from '@/context/UserContext';
import { Button } from '@/components/ui/button';
import { SmilePlus, Reply, MoreVertical } from 'lucide-react';
import { useMessageDelivery } from '@/hooks/useMessageDelivery';

interface MessageBubbleProps {
  message: ChatMessage;
  isOwn: boolean;
  showAvatar?: boolean;
  onReply?: (message: ChatMessage) => void;
  onReact?: (messageId: string, emoji: string) => void;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  isOwn,
  showAvatar = true,
  onReply,
  onReact
}) => {
  const { currentUser } = useUser();
  const { getStatusIcon } = useMessageDelivery();
  const [showReactions, setShowReactions] = useState(false);

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  const handleReaction = (emoji: string) => {
    onReact?.(message.id, emoji);
    setShowReactions(false);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const commonEmojis = ['👍', '❤️', '😂', '😮', '😢', '😡'];

  return (
    <div className={`flex gap-2 group ${isOwn ? 'flex-row-reverse' : 'flex-row'} mb-3`}>
      {showAvatar && !isOwn && (
        <div className="w-8 h-8 rounded-full bg-electric-blue/30 flex-shrink-0 flex items-center justify-center text-white text-xs font-semibold">
          {message.senderAvatar ? (
            <img src={message.senderAvatar} alt={message.senderName} className="w-full h-full rounded-full object-cover" />
          ) : (
            getInitials(message.senderName)
          )}
        </div>
      )}
      
      <div className={`max-w-[70%] ${isOwn ? 'items-end' : 'items-start'} flex flex-col`}>
        {!isOwn && showAvatar && (
          <span className="text-xs text-muted-gray mb-1">{message.senderName}</span>
        )}
        
        <div className={`relative px-3 py-2 rounded-lg ${
          isOwn 
            ? 'bg-electric-blue/20 shadow-glow-sm' 
            : 'bg-deep-gray/40'
        }`}>
          <p className="text-sm break-words">{message.content}</p>
          
          {message.edited && (
            <span className="text-xs text-muted-gray italic ml-2">(edited)</span>
          )}
          
          <div className={`flex items-center gap-1 mt-1 ${isOwn ? 'justify-end' : 'justify-start'}`}>
            <span className="text-xs text-muted-gray">{formatTime(message.timestamp)}</span>
            {isOwn && (
              <span className="text-xs" title={message.status}>
                {getStatusIcon(message.status)}
              </span>
            )}
          </div>
          
          {/* Message Reactions */}
          {message.reactions && message.reactions.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {message.reactions.reduce((acc: any[], reaction) => {
                const existing = acc.find(r => r.emoji === reaction.emoji);
                if (existing) {
                  existing.count++;
                  existing.users.push(reaction.userName);
                } else {
                  acc.push({
                    emoji: reaction.emoji,
                    count: 1,
                    users: [reaction.userName]
                  });
                }
                return acc;
              }, []).map((reactionGroup: any, index: number) => (
                <button
                  key={index}
                  className="text-xs bg-deep-gray/30 px-2 py-1 rounded-full hover:bg-deep-gray/50 transition-colors"
                  title={reactionGroup.users.join(', ')}
                >
                  {reactionGroup.emoji} {reactionGroup.count}
                </button>
              ))}
            </div>
          )}
        </div>
        
        {/* Message Actions */}
        <div className={`opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 mt-1 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-muted-gray hover:text-white"
            onClick={() => setShowReactions(!showReactions)}
          >
            <SmilePlus className="h-3 w-3" />
          </Button>
          
          {onReply && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-muted-gray hover:text-white"
              onClick={() => onReply(message)}
            >
              <Reply className="h-3 w-3" />
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-muted-gray hover:text-white"
          >
            <MoreVertical className="h-3 w-3" />
          </Button>
        </div>
        
        {/* Reaction Picker */}
        {showReactions && (
          <div className="flex gap-1 mt-1 p-2 bg-deep-gray/80 rounded-lg border border-white/10">
            {commonEmojis.map(emoji => (
              <button
                key={emoji}
                className="hover:scale-125 transition-transform p-1"
                onClick={() => handleReaction(emoji)}
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
