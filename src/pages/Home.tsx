
import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { useUser } from '@/context/UserContext';

const Home = () => {
  const { currentUser } = useUser();

  return (
    <AppLayout isAuthenticated={true}>
      <div className="container mx-auto px-4 py-8">
        <div className="glassmorphism p-6 rounded-2xl">
          <h1 className="text-3xl font-gaming font-bold text-electric-blue mb-4">
            Welcome to NexaSkill, {currentUser?.fullName || 'Gamer'}!
          </h1>
          <p className="text-light-gray text-lg mb-6">
            Ready to connect with other skilled players and build amazing projects together?
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="glassmorphism p-4 rounded-xl border border-electric-blue/20">
              <h3 className="text-xl font-semibold text-white mb-2">Discover Players</h3>
              <p className="text-muted-gray">Find teammates with complementary skills</p>
            </div>
            
            <div className="glassmorphism p-4 rounded-xl border border-neon-green/20">
              <h3 className="text-xl font-semibold text-white mb-2">Join Missions</h3>
              <p className="text-muted-gray">Collaborate on exciting projects</p>
            </div>
            
            <div className="glassmorphism p-4 rounded-xl border border-plasma-pink/20">
              <h3 className="text-xl font-semibold text-white mb-2">Level Up</h3>
              <p className="text-muted-gray">Enhance your skills and unlock achievements</p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Home;
