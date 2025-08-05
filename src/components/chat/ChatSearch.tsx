
/**
 * Chat Search Component
 * 
 * Purpose: Advanced search functionality for chat conversations
 * Features:
 * - Full-text message search
 * - Filter by date range
 * - Filter by participants
 * - Search within specific conversations
 */

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Calendar, Filter, X } from 'lucide-react';
import { ChatMessage, Conversation } from '@/types/chat';

interface SearchFilters {
  query: string;
  conversationId: string;
  dateRange: 'all' | 'today' | 'week' | 'month' | 'custom';
  fromDate?: string;
  toDate?: string;
  participant?: string;
  hasAttachments?: boolean;
}

interface ChatSearchProps {
  conversations: Conversation[];
  onSearch: (filters: SearchFilters) => Promise<ChatMessage[]>;
  onClose: () => void;
}

const ChatSearch: React.FC<ChatSearchProps> = ({
  conversations,
  onSearch,
  onClose
}) => {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    conversationId: 'all',
    dateRange: 'all'
  });
  const [results, setResults] = useState<ChatMessage[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSearch = async () => {
    if (!filters.query.trim()) return;
    
    setIsSearching(true);
    try {
      const searchResults = await onSearch(filters);
      setResults(searchResults);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const updateFilter = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      query: '',
      conversationId: 'all',
      dateRange: 'all'
    });
    setResults([]);
  };

  const formatMessagePreview = (message: ChatMessage) => {
    const maxLength = 100;
    return message.content.length > maxLength 
      ? message.content.substring(0, maxLength) + '...'
      : message.content;
  };

  const highlightSearchTerm = (text: string, searchTerm: string) => {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-electric-blue/30 text-electric-blue">{part}</mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="bg-charcoal border border-white/10 rounded-lg p-4 space-y-4">
      {/* Search Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Search className="h-5 w-5 text-electric-blue" />
          <h3 className="font-semibold">Search Messages</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-gray" />
        <Input
          value={filters.query}
          onChange={(e) => updateFilter('query', e.target.value)}
          placeholder="Search for messages..."
          className="pl-10 glass-input"
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-2">
        <Select value={filters.conversationId} onValueChange={(value) => updateFilter('conversationId', value)}>
          <SelectTrigger className="w-48 glass-input">
            <SelectValue placeholder="All conversations" />
          </SelectTrigger>
          <SelectContent className="bg-charcoal border-white/10">
            <SelectItem value="all">All conversations</SelectItem>
            {conversations.map(conv => (
              <SelectItem key={conv.id} value={conv.id}>
                {conv.name || `${conv.participants[0]?.name} ${conv.participants.length > 1 ? `+${conv.participants.length - 1}` : ''}`}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.dateRange} onValueChange={(value) => updateFilter('dateRange', value)}>
          <SelectTrigger className="w-32 glass-input">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-charcoal border-white/10">
            <SelectItem value="all">All time</SelectItem>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This week</SelectItem>
            <SelectItem value="month">This month</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="border-white/10"
        >
          <Filter className="h-4 w-4 mr-2" />
          Advanced
        </Button>
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-deep-gray/20 rounded-lg">
          <div>
            <Label>From Date</Label>
            <Input
              type="date"
              value={filters.fromDate || ''}
              onChange={(e) => updateFilter('fromDate', e.target.value)}
              className="glass-input"
            />
          </div>
          <div>
            <Label>To Date</Label>
            <Input
              type="date"
              value={filters.toDate || ''}
              onChange={(e) => updateFilter('toDate', e.target.value)}
              className="glass-input"
            />
          </div>
        </div>
      )}

      {/* Search Actions */}
      <div className="flex gap-2">
        <Button onClick={handleSearch} disabled={!filters.query.trim() || isSearching} className="flex-1">
          {isSearching ? 'Searching...' : 'Search'}
        </Button>
        <Button variant="outline" onClick={clearFilters}>
          Clear
        </Button>
      </div>

      {/* Search Results */}
      {results.length > 0 && (
        <div className="space-y-2 max-h-80 overflow-y-auto">
          <div className="text-sm text-muted-gray">
            Found {results.length} message{results.length !== 1 ? 's' : ''}
          </div>
          {results.map(message => {
            const conversation = conversations.find(c => c.id === message.conversationId);
            return (
              <div key={message.id} className="p-3 bg-deep-gray/30 rounded-lg cursor-pointer hover:bg-deep-gray/50 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{message.senderName}</span>
                  <span className="text-xs text-muted-gray">
                    {new Date(message.timestamp).toLocaleDateString()}
                  </span>
                </div>
                <div className="text-sm text-muted-gray mb-1">
                  in {conversation?.name || 'Direct Message'}
                </div>
                <div className="text-sm">
                  {highlightSearchTerm(formatMessagePreview(message), filters.query)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ChatSearch;
