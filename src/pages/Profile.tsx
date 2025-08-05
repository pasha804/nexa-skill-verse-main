
/**
 * Profile Page Component
 * 
 * Purpose: User profile page displaying personal information, posts, and enhanced skills management
 * Features:
 * - User profile header with cover photo and avatar
 * - Tabbed content sections (Posts, About, Friends, Skills) with responsive design
 * - Profile editing functionality via EditProfileDialog with skill management
 * - Enhanced skills display with progression tracking
 * - Skill level visualization and progress indicators
 * - Authentication check and redirect with proper error handling
 * - Responsive layout that works on all screen sizes
 * - Integration with skill progression system for level tracking
 * 
 * Dependencies: 
 * - UserContext for current user data and profile management
 * - EditProfileDialog for comprehensive profile editing
 * - SkillProgression hook for tracking skill advancement
 * - Various UI components for layout and interaction
 */

import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import AppLayout from '@/components/layout/AppLayout';
import SkillList from '@/components/skills/SkillList';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { EditIcon, MapPinIcon, Link2Icon, CalendarIcon, TrendingUpIcon } from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { useNavigate } from 'react-router-dom';
import EditProfileDialog from '@/components/profile/EditProfileDialog';
import { useSkillProgression } from '@/hooks/useSkillProgression';

const Profile = () => {
  const { currentUser, isAuthenticated } = useUser();
  const navigate = useNavigate();
  const { getAllSkillProgress } = useSkillProgression();
  
  // Authentication check - redirect to login if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);
  
  // Early return if not authenticated to prevent rendering
  if (!isAuthenticated || !currentUser) {
    return null;
  }

  // Get skill progress data for enhanced display
  const skillsWithProgress = getAllSkillProgress();
  
  return (
    <AppLayout isAuthenticated>
      <div className="max-w-4xl mx-auto px-2 sm:px-4">
        {/* Cover Photo Section with Edit Functionality */}
        <div className="relative h-32 sm:h-48 md:h-64 rounded-xl overflow-hidden mb-12 sm:mb-16">
          <img 
            src={currentUser.coverPhoto} 
            alt="Cover" 
            className="w-full h-full object-cover"
          />
          
          {/* Profile Avatar - positioned to overlap cover photo */}
          <div className="absolute -bottom-8 sm:-bottom-12 left-4 sm:left-8 border-2 sm:border-4 border-charcoal rounded-full">
            <Avatar className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24">
              <AvatarImage src={currentUser.avatar} alt={currentUser.fullName} />
              <AvatarFallback className="text-lg sm:text-2xl md:text-3xl bg-electric-blue/20 text-white">
                {currentUser.fullName.charAt(0)}
              </AvatarFallback>
            </Avatar>
          </div>
          
          {/* Edit Cover Button with Dialog Trigger */}
          <EditProfileDialog>
            <Button 
              size="sm"
              variant="outline" 
              className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-charcoal/50 backdrop-blur-sm border-white/20 text-white hover:bg-charcoal/70 text-xs sm:text-sm"
            >
              <EditIcon className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Edit Cover</span>
              <span className="sm:hidden">Edit</span>
            </Button>
          </EditProfileDialog>
        </div>
        
        {/* Profile Header Information */}
        <div className="px-4 sm:px-8 mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <div className="mb-4 sm:mb-0">
              <h1 className="text-xl sm:text-2xl font-bold text-white">{currentUser.fullName}</h1>
              <p className="text-sm sm:text-base text-light-gray">{currentUser.tagline || 'No tagline set'}</p>
            </div>
            
            {/* Edit Profile Button */}
            <div>
              <EditProfileDialog>
                <Button className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-sm text-sm sm:text-base w-full sm:w-auto">
                  Edit Profile
                </Button>
              </EditProfileDialog>
            </div>
          </div>
          
          {/* User Metadata Display */}
          <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-muted-gray mb-4 sm:mb-6">
            {currentUser.location && (
              <div className="flex items-center">
                <MapPinIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                <span>{currentUser.location}</span>
              </div>
            )}
            
            {currentUser.website && (
              <div className="flex items-center">
                <Link2Icon className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                <a 
                  href={currentUser.website.startsWith('http') ? currentUser.website : `https://${currentUser.website}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-electric-blue hover:underline truncate max-w-32 sm:max-w-none"
                >
                  {currentUser.website.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
            
            <div className="flex items-center">
              <CalendarIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
              <span>{currentUser.joinDate}</span>
            </div>
          </div>
          
          {/* Social Stats Display */}
          <div className="flex gap-3 sm:gap-4 text-xs sm:text-sm mb-4 sm:mb-6">
            <div>
              <span className="font-semibold text-white">{currentUser.following}</span>
              <span className="text-muted-gray ml-1">Following</span>
            </div>
            <div>
              <span className="font-semibold text-white">{currentUser.followers}</span>
              <span className="text-muted-gray ml-1">Followers</span>
            </div>
            <div>
              <span className="font-semibold text-white">{currentUser.skills.length}</span>
              <span className="text-muted-gray ml-1">Skills</span>
            </div>
          </div>
          
          {/* User Bio Display */}
          <p className="text-sm sm:text-base text-light-gray mb-4 sm:mb-6">{currentUser.bio || 'No bio set'}</p>
          
          {/* Skills Preview Section */}
          <div className="mb-4">
            <h3 className="text-xs sm:text-sm font-semibold text-muted-gray uppercase mb-2">Skills</h3>
            <SkillList skills={currentUser.skills.slice(0, 6)} />
            {currentUser.skills.length > 6 && (
              <p className="text-xs text-muted-gray mt-2">
                +{currentUser.skills.length - 6} more skills
              </p>
            )}
          </div>
        </div>
        
        {/* Tabbed Content Section */}
        <Tabs defaultValue="posts" className="px-2 sm:px-6">
          <TabsList className="glassmorphism border-white/10 mb-4 sm:mb-6 w-full grid grid-cols-4">
            <TabsTrigger value="posts" className="data-[state=active]:text-electric-blue text-xs sm:text-sm">
              Posts
            </TabsTrigger>
            <TabsTrigger value="about" className="data-[state=active]:text-electric-blue text-xs sm:text-sm">
              About
            </TabsTrigger>
            <TabsTrigger value="friends" className="data-[state=active]:text-electric-blue text-xs sm:text-sm">
              Friends
            </TabsTrigger>
            <TabsTrigger value="skills" className="data-[state=active]:text-electric-blue text-xs sm:text-sm">
              Skills
            </TabsTrigger>
          </TabsList>
          
          {/* Posts Tab Content */}
          <TabsContent value="posts" className="space-y-4">
            <div className="glassmorphism p-4 sm:p-6 rounded-xl">
              <p className="text-sm sm:text-base text-light-gray">This is where your posts will appear. Create your first post to get started!</p>
              <div className="mt-4">
                <Button className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-sm text-sm sm:text-base w-full sm:w-auto">
                  Create a Post
                </Button>
              </div>
            </div>
          </TabsContent>
          
          {/* About Tab Content */}
          <TabsContent value="about">
            <div className="glassmorphism p-4 sm:p-6 rounded-xl">
              <h3 className="text-base sm:text-lg font-semibold text-white mb-4">About</h3>
              <div className="space-y-4 sm:space-y-6">
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-muted-gray uppercase mb-2">Bio</h4>
                  <p className="text-sm sm:text-base text-light-gray">{currentUser.bio || 'No bio added yet'}</p>
                </div>
                
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-muted-gray uppercase mb-2">Work Experience</h4>
                  <div className="space-y-4">
                    <div className="glassmorphism border-white/5 p-3 sm:p-4 rounded-lg">
                      <div className="font-medium text-white text-sm sm:text-base">No work experience added yet</div>
                      <div className="text-xs sm:text-sm text-muted-gray">Add your work experience to showcase your professional background</div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-muted-gray uppercase mb-2">Education</h4>
                  <div className="glassmorphism border-white/5 p-3 sm:p-4 rounded-lg">
                    <div className="font-medium text-white text-sm sm:text-base">No education added yet</div>
                    <div className="text-xs sm:text-sm text-muted-gray">Add your education to showcase your academic background</div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          {/* Friends Tab Content */}
          <TabsContent value="friends">
            <div className="glassmorphism p-4 sm:p-6 rounded-xl">
              <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Friends</h3>
              <p className="text-sm sm:text-base text-light-gray">You haven't connected with anyone yet. Use the Discover page to find people with similar skills!</p>
              <div className="mt-4">
                <Button 
                  className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-sm text-sm sm:text-base w-full sm:w-auto"
                  onClick={() => navigate('/discover')}
                >
                  Discover People
                </Button>
              </div>
            </div>
          </TabsContent>
          
          {/* Enhanced Skills Tab Content with Progression */}
          <TabsContent value="skills">
            <div className="glassmorphism p-4 sm:p-6 rounded-xl">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3">
                <h3 className="text-base sm:text-lg font-semibold text-white">Skills & Progress</h3>
                <EditProfileDialog>
                  <Button variant="outline" className="border-electric-blue text-electric-blue text-sm w-full sm:w-auto">
                    Manage Skills
                  </Button>
                </EditProfileDialog>
              </div>
              
              <div className="space-y-4 sm:space-y-6">
                {skillsWithProgress.length > 0 ? (
                  Object.entries(
                    skillsWithProgress.reduce((acc, skillWithProgress) => {
                      const category = skillWithProgress.category;
                      acc[category] = acc[category] || [];
                      acc[category].push(skillWithProgress);
                      return acc;
                    }, {} as Record<string, typeof skillsWithProgress>)
                  ).map(([category, skills]) => (
                    <div key={category}>
                      <h4 className="text-xs sm:text-sm font-semibold text-muted-gray uppercase mb-3">
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </h4>
                      <div className="space-y-3">
                        {skills.map(skillWithProgress => (
                          <div key={skillWithProgress.id} className="glassmorphism border-white/5 p-3 sm:p-4 rounded-lg">
                            <div className="flex justify-between items-center">
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-white text-sm sm:text-base truncate">{skillWithProgress.name}</div>
                                <div className="text-xs sm:text-sm text-muted-gray capitalize flex items-center gap-2">
                                  {skillWithProgress.level}
                                  {skillWithProgress.progress.points > 0 && (
                                    <span className="flex items-center gap-1">
                                      <TrendingUpIcon className="w-3 h-3" />
                                      {skillWithProgress.progress.points} pts
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center space-x-1 ml-4">
                                {Array(4).fill(0).map((_, i) => (
                                  <div 
                                    key={i}
                                    className={`w-1.5 sm:w-2 h-6 sm:h-8 rounded-sm ${
                                      (skillWithProgress.level === 'beginner' && i < 1) ||
                                      (skillWithProgress.level === 'intermediate' && i < 2) ||
                                      (skillWithProgress.level === 'advanced' && i < 3) ||
                                      (skillWithProgress.level === 'expert' && i < 4)
                                        ? 'bg-electric-blue' : 'bg-white/10'
                                    }`}
                                  ></div>
                                ))}
                              </div>
                            </div>
                            {skillWithProgress.progress.nextLevelPoints && (
                              <div className="mt-2">
                                <div className="w-full bg-white/10 rounded-full h-1.5">
                                  <div 
                                    className="bg-electric-blue h-1.5 rounded-full transition-all duration-300"
                                    style={{
                                      width: `${Math.min(100, (skillWithProgress.progress.points / skillWithProgress.progress.nextLevelPoints) * 100)}%`
                                    }}
                                  ></div>
                                </div>
                                <p className="text-xs text-muted-gray mt-1">
                                  {skillWithProgress.progress.nextLevelPoints - skillWithProgress.progress.points} points to next level
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-sm sm:text-base text-light-gray mb-4">You haven't added any skills yet.</p>
                    <EditProfileDialog>
                      <Button className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-sm text-sm sm:text-base">
                        Add Your First Skill
                      </Button>
                    </EditProfileDialog>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default Profile;
