
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle
} from '@/components/ui/card';
import AppLayout from '@/components/layout/AppLayout';
import { useUser } from '@/context/UserContext';
import { toast } from 'sonner';

const Login = () => {
  const { login } = useUser();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      toast.error('Please enter both email and password');
      return;
    }
    
    setIsLoading(true);
    try {
      await login(formData.email, formData.password);
      // Redirect will happen in the login function
    } catch (error) {
      toast.error('Login failed. Please check your credentials and try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <AppLayout>
      <div className="container max-w-md py-10">
        <Card className="glassmorphism border-white/10 overflow-hidden">
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl text-white">Welcome back</CardTitle>
            <CardDescription className="text-muted-gray">
              Sign in to your NexaSkill account
            </CardDescription>
          </CardHeader>
          
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  className="glass-input text-white"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link to="/forgot-password" className="text-xs text-electric-blue hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  className="glass-input text-white"
                  required
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="rememberMe"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="rounded text-electric-blue border-white/30 focus:ring-electric-blue"
                />
                <Label htmlFor="rememberMe" className="text-sm text-white">Remember me</Label>
              </div>
            </CardContent>
            
            <CardFooter className="flex flex-col gap-4">
              <Button 
                type="submit"
                className="w-full bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-sm"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
              
              <div className="text-center text-sm">
                <span className="text-muted-gray">Don't have an account?</span>{" "}
                <Link to="/signup" className="text-electric-blue hover:underline">
                  Sign up
                </Link>
              </div>
            </CardFooter>
          </form>
          
          <div className="px-6 py-4 flex items-center justify-center space-x-4">
            <hr className="flex-1 border-white/10" />
            <span className="text-xs text-muted-gray">OR CONTINUE WITH</span>
            <hr className="flex-1 border-white/10" />
          </div>
          
          <div className="px-6 pb-6 flex space-x-4">
            <Button variant="outline" className="flex-1 border-white/10 hover:bg-white/5 space-x-2">
              <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              <span>Google</span>
            </Button>
            <Button variant="outline" className="flex-1 border-white/10 hover:bg-white/5 space-x-2">
              <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="currentColor" d="M12 1A11 11 0 0 0 1 12a11 11 0 0 0 7.5 10.43c.55.1.75-.24.75-.53v-1.86c-3.05.66-3.7-1.48-3.7-1.48-.5-1.27-1.22-1.6-1.22-1.6-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.67 2.57 1.19 3.2.91.1-.7.38-1.19.7-1.47-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.43-2.22 1.14-3-.11-.28-.49-1.42.11-2.95 0 0 .93-.3 3.05 1.13a10.6 10.6 0 0 1 5.5 0c2.12-1.43 3.05-1.13 3.05-1.13.6 1.53.22 2.67.11 2.95.71.78 1.14 1.78 1.14 3 0 4.28-2.6 5.22-5.08 5.5.4.34.75 1.01.75 2.02v3c0 .29.2.63.75.52A11 11 0 0 0 23 12 11 11 0 0 0 12 1z"/></svg>
              <span>GitHub</span>
            </Button>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Login;
