
/**
 * Group Chat Creator Component
 * 
 * Purpose: Interface for creating new group chats
 * Features:
 * - Group name and description setup
 * - Member selection with skill filtering
 * - Permission configuration
 * - Skill focus tagging
 */

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Users, Plus, X } from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { Conversation, Participant, GroupChatSettings } from '@/types/chat';

interface GroupChatCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateGroup: (groupData: Partial<Conversation>) => void;
}

const GroupChatCreator: React.FC<GroupChatCreatorProps> = ({
  isOpen,
  onClose,
  onCreateGroup
}) => {
  const { currentUser } = useUser();
  const [groupName, setGroupName] = useState('');
  const [description, setDescription] = useState('');
  const [purpose, setPurpose] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [isPrivate, setIsPrivate] = useState(false);
  const [settings, setSettings] = useState<GroupChatSettings>({
    allowMemberInvites: true,
    requireAdminApproval: false,
    allowFileSharing: true,
    allowPolls: true,
    maxMembers: 50
  });

  // Mock users for demonstration
  const mockUsers = [
    { id: '1', name: 'Alex Morgan', skills: ['JavaScript', 'React'] },
    { id: '2', name: 'Sarah Chen', skills: ['Design', 'Figma'] },
    { id: '3', name: 'Mike Johnson', skills: ['Python', 'Data Science'] },
    { id: '4', name: 'Emma Wilson', skills: ['Marketing', 'Content'] },
  ];

  const availableSkills = ['JavaScript', 'React', 'Design', 'Python', 'Marketing', 'Data Science', 'Figma', 'Content'];

  const handleCreateGroup = () => {
    if (!groupName.trim() || !currentUser) return;

    const groupData: Partial<Conversation> = {
      type: 'group',
      name: groupName,
      description: description || undefined,
      purpose: purpose || undefined,
      skillTags: selectedSkills,
      isPrivate,
      participants: [
        {
          id: currentUser.id,
          name: currentUser.fullName,
          role: 'admin',
          joinedAt: Date.now(),
          lastSeen: Date.now(),
          isOnline: true
        },
        ...selectedMembers.map(memberId => {
          const user = mockUsers.find(u => u.id === memberId);
          return {
            id: memberId,
            name: user?.name || 'Unknown User',
            role: 'member' as const,
            joinedAt: Date.now(),
            lastSeen: Date.now(),
            isOnline: Math.random() > 0.5
          };
        })
      ],
      adminIds: [currentUser.id]
    };

    onCreateGroup(groupData);
    onClose();
    resetForm();
  };

  const resetForm = () => {
    setGroupName('');
    setDescription('');
    setPurpose('');
    setSelectedSkills([]);
    setSelectedMembers([]);
    setIsPrivate(false);
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const toggleMember = (memberId: string) => {
    setSelectedMembers(prev =>
      prev.includes(memberId)
        ? prev.filter(id => id !== memberId)
        : [...prev, memberId]
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-charcoal border-white/10">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-electric-blue" />
            Create Group Chat
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="groupName">Group Name *</Label>
              <Input
                id="groupName"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder="Enter group name"
                className="glass-input"
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What's this group about?"
                className="glass-input min-h-[80px]"
              />
            </div>

            <div>
              <Label htmlFor="purpose">Purpose/Goal</Label>
              <Input
                id="purpose"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="e.g., Learning React, Project collaboration"
                className="glass-input"
              />
            </div>
          </div>

          {/* Skill Tags */}
          <div>
            <Label>Skill Focus (Optional)</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {availableSkills.map(skill => (
                <button
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className={`px-3 py-1 rounded-full text-xs transition-colors ${
                    selectedSkills.includes(skill)
                      ? 'bg-electric-blue/20 text-electric-blue border border-electric-blue'
                      : 'bg-deep-gray/40 text-muted-gray border border-white/10 hover:border-white/20'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          {/* Member Selection */}
          <div>
            <Label>Add Members</Label>
            <div className="space-y-2 mt-2 max-h-40 overflow-y-auto">
              {mockUsers.map(user => (
                <div key={user.id} className="flex items-center gap-3 p-2 rounded-lg bg-deep-gray/20">
                  <Checkbox
                    checked={selectedMembers.includes(user.id)}
                    onCheckedChange={(checked) => {
                      if (checked === true) {
                        setSelectedMembers(prev => [...prev, user.id]);
                      } else {
                        setSelectedMembers(prev => prev.filter(id => id !== user.id));
                      }
                    }}
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{user.name}</div>
                    <div className="text-xs text-muted-gray">{user.skills.join(', ')}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Checkbox
                checked={isPrivate}
                onCheckedChange={(checked) => setIsPrivate(checked === true)}
              />
              <Label>Private Group</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                checked={settings.allowMemberInvites}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ ...prev, allowMemberInvites: checked === true }))
                }
              />
              <Label>Allow members to invite others</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                checked={settings.allowPolls}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ ...prev, allowPolls: checked === true }))
                }
              />
              <Label>Enable polls and voting</Label>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={handleCreateGroup}
              disabled={!groupName.trim()}
              className="flex-1 bg-electric-blue hover:bg-electric-blue/90 text-black"
            >
              Create Group
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GroupChatCreator;
