
import React, { useState, useEffect } from 'react';
import { useNotifications } from '@/context/NotificationContext';
import { useToast } from '@/hooks/use-toast';

const NotificationManager: React.FC = () => {
  const { notifications } = useNotifications();
  const { toast } = useToast();
  const [activeToasts, setActiveToasts] = useState<string[]>([]);

  useEffect(() => {
    // Show toast for new unread notifications
    const recentNotifications = notifications.filter(
      n => n.status === 'unread' && 
      Date.now() - n.timestamp < 5000 && // Within last 5 seconds
      !activeToasts.includes(n.id)
    );

    recentNotifications.forEach(notification => {
      setActiveToasts(prev => [...prev, notification.id]);

      // Use shadcn toast for simple notifications
      toast({
        title: notification.title,
        description: notification.content,
        duration: 5000,
      });
    });
  }, [notifications, activeToasts, toast]);

  return (
    <div className="fixed top-0 right-0 z-50 p-4 space-y-2 pointer-events-none">
      {/* Toast notifications are handled by shadcn/ui toast system */}
    </div>
  );
};

export default NotificationManager;
