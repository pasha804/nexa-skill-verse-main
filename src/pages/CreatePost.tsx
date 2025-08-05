
import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { PlusCircle, Image, Video, Users, Hash, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

/**
 * Create Post Page Component
 * 
 * Purpose: Interface for creating new posts in the gaming community
 * Features:
 * - Rich text post creation
 * - Media upload options (images/videos)
 * - Gaming tags and categories
 * - Location tagging
 * - Privacy settings
 * - Gaming-themed design with neon accents
 */
const CreatePost = () => {
  // State for post creation
  const [postContent, setPostContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [location, setLocation] = useState('');

  // Popular gaming tags
  const popularTags = [
    'FPS', 'RPG', 'MMORPG', 'Strategy', 'Adventure', 'Indie', 
    'Multiplayer', 'Competitive', 'Casual', 'Streaming'
  ];

  // Handle tag selection
  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  return (
    <AppLayout isAuthenticated={true}>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 rounded-lg bg-electric-blue/20 border border-electric-blue/30">
            <PlusCircle className="h-6 w-6 text-electric-blue" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Create Post</h1>
            <p className="text-muted-gray">Share your gaming experience with the community</p>
          </div>
        </div>

        {/* Main Post Creation Card */}
        <Card className="glassmorphism border-white/10">
          <CardHeader>
            <CardTitle className="text-white">What's on your mind, gamer?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Post Content */}
            <div className="space-y-2">
              <Label htmlFor="content" className="text-white">Post Content</Label>
              <Textarea
                id="content"
                placeholder="Share your latest gaming achievement, tips, or just what you're playing..."
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                className="min-h-[120px] bg-charcoal/50 border-white/20 text-white placeholder:text-muted-gray focus:border-electric-blue resize-none"
              />
              <div className="text-right text-sm text-muted-gray">
                {postContent.length}/500 characters
              </div>
            </div>

            {/* Media Upload Section */}
            <Card className="bg-deep-gray/50 border-white/10">
              <CardContent className="p-4">
                <div className="flex items-center justify-center gap-4">
                  <Button 
                    variant="outline" 
                    className="border-electric-blue/50 text-electric-blue hover:bg-electric-blue/10"
                  >
                    <Image className="h-4 w-4 mr-2" />
                    Add Image
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-neon-green/50 text-neon-green hover:bg-neon-green/10"
                  >
                    <Video className="h-4 w-4 mr-2" />
                    Add Video
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Gaming Tags */}
            <div className="space-y-3">
              <Label className="text-white flex items-center gap-2">
                <Hash className="h-4 w-4 text-electric-blue" />
                Gaming Tags
              </Label>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant={selectedTags.includes(tag) ? "default" : "outline"}
                    className={`cursor-pointer transition-all duration-200 ${
                      selectedTags.includes(tag)
                        ? 'bg-electric-blue text-black hover:bg-electric-blue/90'
                        : 'border-white/30 text-muted-gray hover:border-electric-blue hover:text-electric-blue'
                    }`}
                    onClick={() => toggleTag(tag)}
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
              {selectedTags.length > 0 && (
                <div className="text-sm text-muted-gray">
                  Selected: {selectedTags.map(tag => `#${tag}`).join(', ')}
                </div>
              )}
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location" className="text-white flex items-center gap-2">
                <MapPin className="h-4 w-4 text-electric-blue" />
                Location (Optional)
              </Label>
              <Input
                id="location"
                placeholder="Where are you gaming from?"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="bg-charcoal/50 border-white/20 text-white placeholder:text-muted-gray focus:border-electric-blue"
              />
            </div>

            {/* Privacy Settings */}
            <Card className="bg-deep-gray/30 border-white/10">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-electric-blue" />
                    <span className="text-white">Who can see this post?</span>
                  </div>
                  <Button variant="outline" size="sm" className="border-white/30 text-muted-gray">
                    Everyone
                  </Button>
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-end">
          <Button variant="outline" className="border-white/30 text-muted-gray hover:text-white">
            Save as Draft
          </Button>
          <Button 
            className="bg-electric-blue hover:bg-electric-blue/90 text-black shadow-glow-sm px-8"
            disabled={!postContent.trim()}
          >
            <PlusCircle className="h-4 w-4 mr-2" />
            Publish Post
          </Button>
        </div>

        {/* Post Preview */}
        {postContent && (
          <Card className="glassmorphism border-white/10">
            <CardHeader>
              <CardTitle className="text-white text-lg">Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-white">{postContent}</p>
                {selectedTags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {selectedTags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                )}
                {location && (
                  <div className="flex items-center gap-1 text-sm text-muted-gray">
                    <MapPin className="h-3 w-3" />
                    {location}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
};

export default CreatePost;
