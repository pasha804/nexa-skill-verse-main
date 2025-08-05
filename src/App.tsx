
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UserProvider } from './context/UserContext';
import { NotificationProvider } from './context/NotificationContext';
import NotificationManager from './components/notifications/NotificationManager';
import { Toaster } from './components/ui/toaster';
import { TooltipProvider } from './components/ui/tooltip';
import { useUser } from './context/UserContext';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Profile from './pages/Profile';
import Friends from './pages/Friends';
import HowItWorks from './pages/HowItWorks';
import Features from './pages/Features';
import About from './pages/About';
import Pricing from './pages/Pricing';
import Discover from './pages/Discover';
import Index from './pages/Index';
import Notifications from './pages/Notifications';
import Meetings from './pages/Meetings';
import Chat from './pages/Chat';
import Settings from './pages/Settings';
import CreatePost from './pages/CreatePost';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

// Protected Route wrapper for authenticated pages
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useUser();
  
  if (!isAuthenticated) {
    return <Landing />;
  }
  
  return <>{children}</>;
};

// Public Route wrapper for login/signup pages (redirects to home if already authenticated)
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useUser();
  
  if (isAuthenticated) {
    return <Home />;
  }
  
  return <>{children}</>;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Landing page for non-authenticated users */}
      <Route path="/" element={<Landing />} />
      <Route path="/index" element={<Index />} />
      
      {/* Public routes (login/signup) */}
      <Route path="/login" element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      } />
      <Route path="/signup" element={
        <PublicRoute>
          <SignUp />
        </PublicRoute>
      } />
      
      {/* Public information pages - accessible to everyone */}
      <Route path="/features" element={<Features />} />
      <Route path="/about" element={<About />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      
      {/* Protected routes (require authentication) */}
      <Route path="/home" element={
        <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      } />
      <Route path="/profile/:id" element={
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      } />
      <Route path="/friends" element={
        <ProtectedRoute>
          <Friends />
        </ProtectedRoute>
      } />
      <Route path="/discover" element={
        <ProtectedRoute>
          <Discover />
        </ProtectedRoute>
      } />
      <Route path="/notifications" element={
        <ProtectedRoute>
          <Notifications />
        </ProtectedRoute>
      } />
      <Route path="/meetings" element={
        <ProtectedRoute>
          <Meetings />
        </ProtectedRoute>
      } />
      <Route path="/chat" element={
        <ProtectedRoute>
          <Chat />
        </ProtectedRoute>
      } />
      <Route path="/settings" element={
        <ProtectedRoute>
          <Settings />
        </ProtectedRoute>
      } />
      <Route path="/create-post" element={
        <ProtectedRoute>
          <CreatePost />
        </ProtectedRoute>
      } />
      
      {/* 404 page */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <TooltipProvider>
          <UserProvider>
            <NotificationProvider>
              <div className="min-h-screen bg-charcoal">
                <AppRoutes />
                <NotificationManager />
                <Toaster />
              </div>
            </NotificationProvider>
          </UserProvider>
        </TooltipProvider>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
