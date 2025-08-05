
import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, Bell, User, MessageSquare, Video, Settings } from 'lucide-react';
import { Notification } from '@/types/notification';
import { cn } from '@/lib/utils';

interface NotificationToastProps {
  notification: Notification;
  onClose: () => void;
  onAction?: () => void;
  duration?: number;
}

const NotificationToast: React.FC<NotificationToastProps> = ({
  notification,
  onClose,
  onAction,
  duration = 5000
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Enter animation
    setTimeout(() => setIsVisible(true), 100);

    // Auto-dismiss
    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(onClose, 300);
  };

  const getIcon = () => {
    switch (notification.type) {
      case 'connection':
        return <User className="h-4 w-4" />;
      case 'chat':
        return <MessageSquare className="h-4 w-4" />;
      case 'meeting':
        return <Video className="h-4 w-4" />;
      case 'system':
        return <Settings className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getPriorityColor = () => {
    switch (notification.priority) {
      case 'critical':
        return 'border-red-500 shadow-red-500/20';
      case 'high':
        return 'border-orange-500 shadow-orange-500/20';
      case 'medium':
        return 'border-electric-blue shadow-electric-blue/20';
      default:
        return 'border-white/20';
    }
  };

  return (
    <Card className={cn(
      "fixed top-4 right-4 z-50 w-80 p-4 glassmorphism transition-all duration-300",
      getPriorityColor(),
      isVisible && !isExiting ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
    )}>
      <div className="flex items-start gap-3">
        {notification.senderAvatar ? (
          <div className="w-8 h-8 rounded-full bg-electric-blue/20 flex items-center justify-center text-xs font-medium">
            {notification.senderAvatar}
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-electric-blue">
            {getIcon()}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-medium truncate">{notification.title}</h4>
            {notification.priority !== 'low' && (
              <Badge variant="outline" className="text-xs">
                {notification.priority}
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-gray line-clamp-2">{notification.content}</p>
          
          {notification.actionText && (
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 h-6 text-xs text-electric-blue hover:text-white"
              onClick={onAction}
            >
              {notification.actionText}
            </Button>
          )}
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="h-6 w-6 p-0 text-muted-gray hover:text-white"
          onClick={handleClose}
        >
          <X className="h-3 w-3" />
        </Button>
      </div>
    </Card>
  );
};

export default NotificationToast;
