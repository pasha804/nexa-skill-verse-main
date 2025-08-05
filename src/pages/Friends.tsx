
import React, { useState, useEffect } from 'react';
import { useUser } from '@/context/UserContext';
import AppLayout from '@/components/layout/AppLayout';
import FriendRequests from '@/components/friends/FriendRequests';
import FriendsList from '@/components/friends/FriendsList';
import ConnectionSuggestions from '@/components/friends/ConnectionSuggestions';
import SkillCompatibility from '@/components/friends/SkillCompatibility';
import NetworkStats from '@/components/friends/NetworkStats';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, UserPlus, Filter, Users, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const Friends = () => {
  const { currentUser, isAuthenticated } = useUser();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTabFromUrl = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(activeTabFromUrl || 'requests');
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingRequestCount, setPendingRequestCount] = useState(3); // Mock data, would come from API
  
  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Update URL when tab changes for sharing/bookmarking
  useEffect(() => {
    setSearchParams({ tab: activeTab });
  }, [activeTab, setSearchParams]);

  const handleTabChange = (value) => {
    setActiveTab(value);
    // We would typically fetch data specific to this tab here
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // In a real app, we'd use this to filter the current view
    console.log('Searching for:', searchQuery);
  };

  return (
    <AppLayout isAuthenticated={isAuthenticated}>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Friends & Connections</h1>
            <p className="text-muted-foreground mt-1">Manage your network and discover new connections</p>
          </div>
          <NetworkStats />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center mb-8">
          <form onSubmit={handleSearch} className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input 
              type="search"
              placeholder="Search friends by name or skills..."
              className="pl-10 py-5 glass-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span>Filter</span>
            </Button>
            
            <Button className="bg-electric-blue text-black hover:bg-electric-blue/90" size="sm">
              <UserPlus className="h-4 w-4 mr-2" />
              <span>Add Friend</span>
            </Button>
          </div>
        </div>
        
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid grid-cols-4 mb-8">
            <TabsTrigger value="requests" className="flex items-center justify-center gap-2">
              <Users className="h-4 w-4" />
              <span>Requests</span>
              {pendingRequestCount > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 min-w-5 flex items-center justify-center rounded-full text-xs">
                  {pendingRequestCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="friends" className="flex items-center justify-center gap-2">
              <Users className="h-4 w-4" />
              <span>My Friends</span>
            </TabsTrigger>
            <TabsTrigger value="suggestions" className="flex items-center justify-center gap-2">
              <Sparkles className="h-4 w-4" />
              <span>Suggestions</span>
            </TabsTrigger>
            <TabsTrigger value="compatibility" className="flex items-center justify-center gap-2">
              <Users className="h-4 w-4" />
              <span>Compatibility</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="requests" className="focus:outline-none">
            <FriendRequests />
          </TabsContent>
          
          <TabsContent value="friends" className="focus:outline-none">
            <FriendsList />
          </TabsContent>
          
          <TabsContent value="suggestions" className="focus:outline-none">
            <ConnectionSuggestions />
          </TabsContent>
          
          <TabsContent value="compatibility" className="focus:outline-none">
            <SkillCompatibility />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default Friends;
