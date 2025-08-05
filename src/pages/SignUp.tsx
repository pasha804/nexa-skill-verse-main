
import React, { useState, useRef } from 'react';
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
import { cn } from '@/lib/utils';
import SkillSelector from '@/components/skills/SkillSelector';
import { useUser } from '@/context/UserContext';
import { Skill } from '@/components/skills/SkillList';
import { toast } from 'sonner';

const SignUp = () => {
  const { signup } = useUser();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    skills: [] as Skill[],
    bio: '',
    location: '',
    website: '',
    tagline: '',
    avatar: '',
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleAddSkill = (skill: Skill) => {
    setFormData(prev => ({
      ...prev,
      skills: [...prev.skills, skill]
    }));
  };
  
  const handleRemoveSkill = (skillId: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill.id !== skillId)
    }));
  };
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size should be less than 5MB');
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setPreviewImage(event.target.result as string);
        setFormData(prev => ({ ...prev, avatar: event.target?.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };
  
  const validateCurrentStep = () => {
    switch(currentStep) {
      case 0:
        if (!formData.fullName.trim()) {
          toast.error('Please enter your full name');
          return false;
        }
        if (!formData.email.trim() || !formData.email.includes('@')) {
          toast.error('Please enter a valid email address');
          return false;
        }
        if (formData.password.length < 8) {
          toast.error('Password must be at least 8 characters long');
          return false;
        }
        if (formData.password !== formData.confirmPassword) {
          toast.error('Passwords do not match');
          return false;
        }
        return true;
        
      case 1:
        if (formData.skills.length === 0) {
          toast.error('Please add at least one skill');
          return false;
        }
        return true;
        
      case 2:
        return true;
        
      default:
        return true;
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateCurrentStep()) {
      return;
    }
    
    if (currentStep < 2) {
      setCurrentStep(currentStep + 1);
    } else {
      try {
        await signup(formData);
      } catch (error) {
        toast.error('Failed to create account. Please try again.');
      }
    }
  };
  
  const steps = [
    {
      title: "Your Information",
      description: "Create your account with basic details",
      fields: (
        <>
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                name="fullName"
                placeholder="John Doe"
                className="glass-input text-white"
                required
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>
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
              <Label htmlFor="password">Password</Label>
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
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                className="glass-input text-white"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>
          </div>
        </>
      )
    },
    {
      title: "Skills & Expertise",
      description: "Add your skills to connect with others",
      fields: (
        <SkillSelector
          selectedSkills={formData.skills}
          onAddSkill={handleAddSkill}
          onRemoveSkill={handleRemoveSkill}
        />
      )
    },
    {
      title: "Profile Setup",
      description: "Customize your profile",
      fields: (
        <>
          <div className="space-y-4">
            <div className="flex flex-col items-center space-y-4">
              <div 
                className="relative w-24 h-24 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center bg-charcoal overflow-hidden cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                {previewImage ? (
                  <img src={previewImage} alt="Profile preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-muted-gray text-4xl">+</div>
                )}
                <input 
                  ref={fileInputRef}
                  type="file" 
                  className="opacity-0 absolute inset-0 cursor-pointer" 
                  accept="image/*" 
                  onChange={handleFileUpload}
                />
              </div>
              <p className="text-sm text-muted-gray">Upload Profile Picture</p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="tagline">Tagline</Label>
              <Input
                id="tagline"
                name="tagline"
                placeholder="e.g. Frontend Developer & UX Designer"
                className="glass-input text-white"
                value={formData.tagline}
                onChange={handleChange}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <textarea
                id="bio"
                name="bio"
                placeholder="Tell others about yourself..."
                className="glass-input text-white w-full h-24 resize-none rounded-lg p-2"
                value={formData.bio}
                onChange={handleChange}
                maxLength={300}
              ></textarea>
              <p className="text-xs text-muted-gray text-right">
                {formData.bio.length}/300 characters
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="location">Location (Optional)</Label>
              <Input
                id="location"
                name="location"
                placeholder="City, Country"
                className="glass-input text-white"
                value={formData.location}
                onChange={handleChange}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="website">Website (Optional)</Label>
              <Input
                id="website"
                name="website"
                placeholder="https://yourwebsite.com"
                className="glass-input text-white"
                value={formData.website}
                onChange={handleChange}
              />
            </div>
          </div>
        </>
      )
    }
  ];
  
  return (
    <AppLayout>
      <div className="container px-4 sm:px-6 py-4 sm:py-6 md:py-8 lg:py-10 mx-auto max-w-lg">
        <Card className="glassmorphism border-white/10 overflow-hidden w-full">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl md:text-2xl text-white">Create an account</CardTitle>
            <CardDescription className="text-xs sm:text-sm md:text-base text-muted-gray">
              Join NexaSkill to connect with others through your skills
            </CardDescription>
          </CardHeader>
          
          <div className="px-3 sm:px-4 md:px-6 mb-3 sm:mb-4">
            <div className="flex items-center justify-between gap-1 sm:gap-2">
              {steps.map((step, idx) => (
                <React.Fragment key={idx}>
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      "w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-xs md:text-sm",
                      idx < currentStep 
                        ? "bg-electric-blue text-black" 
                        : idx === currentStep 
                        ? "border-2 border-electric-blue text-white" 
                        : "bg-muted-gray/20 text-muted-gray"
                    )}>
                      {idx < currentStep ? "✓" : idx + 1}
                    </div>
                    <span className="text-[8px] xs:text-[10px] sm:text-xs text-muted-gray mt-1 text-center whitespace-nowrap">
                      {window.innerWidth < 350 ? (idx === 0 ? "Info" : idx === 1 ? "Skills" : "Profile") : step.title}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className={cn(
                      "flex-1 h-0.5 mx-1",
                      idx < currentStep ? "bg-electric-blue" : "bg-muted-gray/20"
                    )}></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
          
          <form onSubmit={handleSubmit}>
            <CardContent className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4">
              <div className="space-y-1 mb-3 sm:mb-4">
                <h3 className="text-base sm:text-lg font-semibold text-white">{steps[currentStep].title}</h3>
                <p className="text-xs sm:text-sm text-muted-gray">{steps[currentStep].description}</p>
              </div>
              
              {steps[currentStep].fields}
            </CardContent>
            
            <CardFooter className="flex flex-col xs:flex-row justify-between gap-2 xs:gap-4 border-t border-white/5 p-3 sm:p-4 md:p-6 pt-3 sm:pt-4">
              <Button 
                type="button" 
                variant="outline" 
                className="w-full xs:w-auto border-white/10 text-white hover:bg-white/5"
                onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
                disabled={currentStep === 0}
              >
                {currentStep === 0 ? "Cancel" : "Back"}
              </Button>
              
              <Button 
                type="submit"
                className="w-full xs:w-auto bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-sm"
              >
                {currentStep === steps.length - 1 ? "Create Account" : "Continue"}
              </Button>
            </CardFooter>
          </form>
          
          <div className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-center text-xs sm:text-sm border-t border-white/5">
            <span className="text-muted-gray">Already have an account?</span>{" "}
            <Link to="/login" className="text-electric-blue hover:underline">
              Sign in
            </Link>
          </div>
          
          <div className="px-3 sm:px-4 md:px-6 pb-3 sm:pb-4 flex items-center justify-center space-x-4">
            <hr className="flex-1 border-white/10" />
            <span className="text-[10px] xs:text-xs text-muted-gray">OR CONTINUE WITH</span>
            <hr className="flex-1 border-white/10" />
          </div>
          
          <div className="px-3 sm:px-4 md:px-6 pb-3 sm:pb-6 flex flex-col xs:flex-row gap-2 xs:gap-3 sm:gap-4">
            <Button variant="outline" className="flex-1 border-white/10 hover:bg-white/5 space-x-2 py-3 sm:py-5">
              <svg className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              <span className="text-xs sm:text-sm">Google</span>
            </Button>
            <Button variant="outline" className="flex-1 border-white/10 hover:bg-white/5 space-x-2 py-3 sm:py-5">
              <svg className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24"><path fill="currentColor" d="M12 1A11 11 0 0 0 1 12a11 11 0 0 0 7.5 10.43c.55.1.75-.24.75-.53v-1.86c-3.05.66-3.7-1.48-3.7-1.48-.5-1.27-1.22-1.6-1.22-1.6-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.67 2.57 1.19 3.2.91.1-.7.38-1.19.7-1.47-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.43-2.22 1.14-3-.11-.28-.49-1.42.11-2.95 0 0 .93-.3 3.05 1.13a10.6 10.6 0 0 1 5.5 0c2.12-1.43 3.05-1.13 3.05-1.13.6 1.53.22 2.67.11 2.95.71.78 1.14 1.78 1.14 3 0 4.28-2.6 5.22-5.08 5.5.4.34.75 1.01.75 2.02v3c0 .29.2.63.75.52A11 11 0 0 0 23 12 11 11 0 0 0 12 1z"/></svg>
              <span className="text-xs sm:text-sm">GitHub</span>
            </Button>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
};

export default SignUp;
