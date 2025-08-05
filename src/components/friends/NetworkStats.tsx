
/**
 * NetworkStats Component
 * 
 * Purpose: Display user's network statistics and connection metrics
 * Features:
 * - Shows total connections, pending requests, recent activity
 * - Visual network strength indicator
 * - Responsive grid layout for mobile and desktop
 * - Gaming-themed icons and styling
 */

import React from 'react';
import { useUser } from '@/context/UserContext';
import { Card } from '@/components/ui/card';
import { Users, UserPlus, UserCheck, Clock } from 'lucide-react';

const NetworkStats = () => {
  const { currentUser } = useUser();
  
  // In a real app, these would come from API calls or context
  const stats = {
    totalConnections: currentUser?.following || 0,
    pendingRequests: 2, // Mock data
    recentActivity: 5, // Mock data
    connectionStrength: 0.7, // Scale of 0-1
  };

  return (
    <Card className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full sm:w-auto">
      <div className="flex items-center gap-2">
        <Users className="h-4 w-4 text-primary" />
        <div>
          <p className="text-xs text-muted-foreground">Connections</p>
          <p className="font-semibold">{stats.totalConnections}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <UserPlus className="h-4 w-4 text-primary" />
        <div>
          <p className="text-xs text-muted-foreground">Pending</p>
          <p className="font-semibold">{stats.pendingRequests}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4 text-primary" />
        <div>
          <p className="text-xs text-muted-foreground">Recent Activity</p>
          <p className="font-semibold">{stats.recentActivity}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <UserCheck className="h-4 w-4 text-primary" />
        <div>
          <p className="text-xs text-muted-foreground">Network Strength</p>
          <div className="w-16 h-1.5 bg-gray-200 rounded-full mt-1">
            <div 
              className="h-full bg-primary rounded-full"
              style={{ width: `${stats.connectionStrength * 100}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
};

export default NetworkStats;
