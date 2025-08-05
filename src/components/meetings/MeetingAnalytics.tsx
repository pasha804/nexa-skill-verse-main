
/**
 * Meeting Analytics Component
 * 
 * Purpose: Displays meeting metrics and historical data
 */

import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Clock, 
  Star, 
  Calendar,
  Award,
  Target,
  Activity
} from 'lucide-react';

const MeetingAnalytics: React.FC = () => {
  // Mock analytics data
  const weeklyMeetings = [
    { week: 'Week 1', meetings: 4, hours: 6 },
    { week: 'Week 2', meetings: 6, hours: 9 },
    { week: 'Week 3', meetings: 5, hours: 7.5 },
    { week: 'Week 4', meetings: 8, hours: 12 },
  ];

  const skillUtilization = [
    { skill: 'JavaScript', sessions: 12, color: '#3B82F6' },
    { skill: 'Design', sessions: 8, color: '#8B5CF6' },
    { skill: 'Marketing', sessions: 6, color: '#10B981' },
    { skill: 'Python', sessions: 4, color: '#F59E0B' },
  ];

  const participationTrend = [
    { month: 'Jan', participation: 85, satisfaction: 4.2 },
    { month: 'Feb', participation: 78, satisfaction: 4.0 },
    { month: 'Mar', participation: 92, satisfaction: 4.5 },
    { month: 'Apr', participation: 88, satisfaction: 4.3 },
    { month: 'May', participation: 95, satisfaction: 4.7 },
  ];

  const connectionStats = {
    newConnections: 12,
    strengthenedRelationships: 8,
    skillMatches: 15,
    mentoringSessions: 6
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glassmorphism border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-electric-blue/20 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-electric-blue" />
            </div>
            <div>
              <p className="text-sm text-muted-gray">This Month</p>
              <p className="text-2xl font-bold">23</p>
              <p className="text-xs text-green-400 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +15% from last month
              </p>
            </div>
          </div>
        </Card>

        <Card className="glassmorphism border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
              <Clock className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-muted-gray">Total Hours</p>
              <p className="text-2xl font-bold">34.5</p>
              <p className="text-xs text-green-400 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +8% efficiency
              </p>
            </div>
          </div>
        </Card>

        <Card className="glassmorphism border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <Users className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-muted-gray">Avg Attendance</p>
              <p className="text-2xl font-bold">92%</p>
              <p className="text-xs text-green-400 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +5% improvement
              </p>
            </div>
          </div>
        </Card>

        <Card className="glassmorphism border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
              <Star className="h-5 w-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-muted-gray">Satisfaction</p>
              <p className="text-2xl font-bold">4.6</p>
              <p className="text-xs text-green-400 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +0.3 this month
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="trends" className="w-full">
        <TabsList className="bg-deep-gray/30">
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="connections">Connections</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-6">
          {/* Meeting Frequency Chart */}
          <Card className="glassmorphism border-white/10 p-6">
            <h3 className="text-lg font-semibold mb-4">Meeting Activity</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyMeetings}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="week" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="meetings" fill="#60A5FA" name="Meetings" />
                <Bar dataKey="hours" fill="#A78BFA" name="Hours" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Participation Trend */}
          <Card className="glassmorphism border-white/10 p-6">
            <h3 className="text-lg font-semibold mb-4">Participation & Satisfaction</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={participationTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="participation" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  name="Participation %"
                />
                <Line 
                  type="monotone" 
                  dataKey="satisfaction" 
                  stroke="#F59E0B" 
                  strokeWidth={3}
                  name="Satisfaction"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="skills" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Skill Utilization Chart */}
            <Card className="glassmorphism border-white/10 p-6">
              <h3 className="text-lg font-semibold mb-4">Skill Utilization</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={skillUtilization}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="sessions"
                    label={({ skill, percent }) => `${skill} ${(percent * 100).toFixed(0)}%`}
                  >
                    {skillUtilization.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            {/* Skill Progress */}
            <Card className="glassmorphism border-white/10 p-6">
              <h3 className="text-lg font-semibold mb-4">Skill Development</h3>
              <div className="space-y-4">
                {skillUtilization.map((skill) => (
                  <div key={skill.skill}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">{skill.skill}</span>
                      <span className="text-sm text-muted-gray">{skill.sessions} sessions</span>
                    </div>
                    <Progress 
                      value={(skill.sessions / 15) * 100} 
                      className="h-2"
                    />
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Recent Achievements */}
          <Card className="glassmorphism border-white/10 p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Award className="h-5 w-5 text-electric-blue" />
              Recent Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-3 rounded-lg bg-electric-blue/10 border border-electric-blue/20">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="h-4 w-4 text-electric-blue" />
                  <span className="text-sm font-medium">Expert Presenter</span>
                </div>
                <p className="text-xs text-muted-gray">Led 5 successful presentations</p>
              </div>
              
              <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="h-4 w-4 text-green-400" />
                  <span className="text-sm font-medium">Team Builder</span>
                </div>
                <p className="text-xs text-muted-gray">Facilitated 10 collaborative sessions</p>
              </div>
              
              <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="h-4 w-4 text-purple-400" />
                  <span className="text-sm font-medium">Consistent Contributor</span>
                </div>
                <p className="text-xs text-muted-gray">Attended 95% of scheduled meetings</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="connections" className="space-y-6">
          {/* Connection Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(connectionStats).map(([key, value]) => (
              <Card key={key} className="glassmorphism border-white/10 p-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-electric-blue">{value}</p>
                  <p className="text-sm text-muted-gray capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {/* Connection Network */}
          <Card className="glassmorphism border-white/10 p-6">
            <h3 className="text-lg font-semibold mb-4">Connection Network Growth</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">New Connections This Month</h4>
                <div className="space-y-2">
                  {[
                    { name: 'Alex Morgan', skill: 'JavaScript', sessions: 3 },
                    { name: 'Sarah Chen', skill: 'Design', sessions: 2 },
                    { name: 'Mike Johnson', skill: 'Data Science', sessions: 4 },
                  ].map((connection) => (
                    <div key={connection.name} className="flex items-center justify-between p-2 rounded-lg bg-deep-gray/40">
                      <div>
                        <p className="text-sm font-medium">{connection.name}</p>
                        <p className="text-xs text-muted-gray">{connection.skill}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {connection.sessions} sessions
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Strongest Collaborations</h4>
                <div className="space-y-2">
                  {[
                    { name: 'Emma Wilson', strength: 95, type: 'Mentoring' },
                    { name: 'David Lee', strength: 87, type: 'Project Partner' },
                    { name: 'Lisa Park', strength: 82, type: 'Skill Exchange' },
                  ].map((collab) => (
                    <div key={collab.name} className="p-2 rounded-lg bg-deep-gray/40">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-medium">{collab.name}</p>
                        <span className="text-xs text-electric-blue">{collab.strength}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <Progress value={collab.strength} className="h-1 flex-1 mr-2" />
                        <span className="text-xs text-muted-gray">{collab.type}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="goals" className="space-y-6">
          {/* Personal Goals */}
          <Card className="glassmorphism border-white/10 p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Target className="h-5 w-5 text-electric-blue" />
              Personal Development Goals
            </h3>
            <div className="space-y-4">
              {[
                { goal: 'Lead 2 workshops this month', progress: 50, current: 1, target: 2 },
                { goal: 'Connect with 5 new mentors', progress: 80, current: 4, target: 5 },
                { goal: 'Improve presentation skills', progress: 70, current: 7, target: 10 },
                { goal: 'Complete skill verification', progress: 90, current: 9, target: 10 },
              ].map((goal, index) => (
                <div key={index} className="p-4 rounded-lg bg-deep-gray/40">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">{goal.goal}</p>
                    <span className="text-sm text-muted-gray">{goal.current}/{goal.target}</span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                  <p className="text-xs text-muted-gray mt-1">{goal.progress}% complete</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Recommendations */}
          <Card className="glassmorphism border-white/10 p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Activity className="h-5 w-5 text-electric-blue" />
              Improvement Recommendations
            </h3>
            <div className="space-y-3">
              {[
                {
                  title: 'Schedule Regular Check-ins',
                  description: 'Your mentoring relationships could benefit from more frequent sessions.',
                  action: 'Schedule weekly 30-min check-ins'
                },
                {
                  title: 'Expand Skill Diversity',
                  description: 'Consider exploring adjacent skills to broaden your expertise.',
                  action: 'Join a design thinking workshop'
                },
                {
                  title: 'Increase Peer Collaboration',
                  description: 'Your peer-to-peer learning shows high satisfaction rates.',
                  action: 'Start a study group'
                }
              ].map((rec, index) => (
                <div key={index} className="p-4 rounded-lg bg-electric-blue/5 border border-electric-blue/20">
                  <h4 className="font-medium text-electric-blue mb-1">{rec.title}</h4>
                  <p className="text-sm text-muted-gray mb-2">{rec.description}</p>
                  <Badge variant="outline" className="text-xs border-electric-blue text-electric-blue">
                    {rec.action}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MeetingAnalytics;
