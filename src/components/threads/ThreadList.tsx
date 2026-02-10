'use client';

import { useStore } from '@/store/useStore';
import { Thread } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import {
  Search,
  Plus,
  ChevronDown,
  Pin,
  CheckCircle2,
  Circle,
  MessageCircle,
  Heart,
  Award,
  HelpCircle,
  FileText,
  Megaphone,
} from 'lucide-react';

export default function ThreadList() {
  const {
    filteredThreads,
    selectedThread,
    setSelectedThread,
    searchQuery,
    setSearchQuery,
    activeFilter,
    activeCategory,
    activeSort,
    setActiveSort,
    openComposer,
  } = useStore();

  const threads = filteredThreads();

  return (
    <div className="w-[380px] bg-white flex flex-col border-r border-[#e5e7eb] flex-shrink-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#e5e7eb]">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[#1a1c1e] font-semibold text-base">
            {activeCategory ? activeCategory.name : activeFilter === 'all' ? 'All Threads' : activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)}
          </h2>
          <button
            onClick={() => openComposer('question')}
            className="flex items-center gap-1.5 bg-[#4A90D9] hover:bg-[#3a7bc8] text-white px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer"
          >
            <Plus size={16} />
            <span>New Thread</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9ca3af]"
          />
          <input
            type="text"
            placeholder="Search threads..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-[#f3f4f6] border border-[#e5e7eb] rounded-md text-sm text-[#1a1c1e] placeholder-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#4A90D9] focus:border-transparent"
          />
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2 mt-2">
          <select
            value={activeSort}
            onChange={(e) => setActiveSort(e.target.value as typeof activeSort)}
            className="text-xs text-[#6b7280] bg-transparent border border-[#e5e7eb] rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-[#4A90D9] cursor-pointer"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="most-hearts">Most Hearts</option>
            <option value="most-replies">Most Replies</option>
          </select>
          <span className="text-xs text-[#9ca3af]">
            {threads.length} thread{threads.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Thread list */}
      <div className="flex-1 overflow-y-auto">
        {threads.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-[#9ca3af]">
            <MessageCircle size={40} className="mb-3 opacity-50" />
            <p className="text-sm">No threads found</p>
          </div>
        ) : (
          threads.map((thread) => (
            <ThreadListItem
              key={thread.id}
              thread={thread}
              isSelected={selectedThread?.id === thread.id}
              onClick={() => setSelectedThread(thread)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function ThreadListItem({
  thread,
  isSelected,
  onClick,
}: {
  thread: Thread;
  isSelected: boolean;
  onClick: () => void;
}) {
  const getTypeIcon = () => {
    switch (thread.type) {
      case 'question':
        return <HelpCircle size={14} className="text-[#6366f1]" />;
      case 'announcement':
        return <Megaphone size={14} className="text-[#f59e0b]" />;
      default:
        return <FileText size={14} className="text-[#6b7280]" />;
    }
  };

  const getStatusIndicator = () => {
    if (thread.isPinned) {
      return <Pin size={12} className="text-[#8b5cf6] fill-[#8b5cf6]" />;
    }
    if (thread.status === 'resolved') {
      return <CheckCircle2 size={12} className="text-[#10b981]" />;
    }
    if (thread.status === 'unread') {
      return <Circle size={8} className="text-[#4A90D9] fill-[#4A90D9]" />;
    }
    return null;
  };

  const timeAgo = formatDistanceToNow(new Date(thread.updatedAt), { addSuffix: false });

  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 border-b border-[#f3f4f6] transition-colors cursor-pointer ${
        isSelected
          ? 'bg-[#eff6ff] border-l-2 border-l-[#4A90D9]'
          : 'hover:bg-[#f9fafb] border-l-2 border-l-transparent'
      }`}
    >
      <div className="flex items-start gap-2">
        {/* Status indicator */}
        <div className="flex-shrink-0 w-4 h-4 flex items-center justify-center mt-0.5">
          {getStatusIndicator()}
        </div>

        <div className="min-w-0 flex-1">
          {/* Title row */}
          <div className="flex items-center gap-1.5 mb-1">
            {getTypeIcon()}
            <span
              className={`text-sm leading-tight truncate ${
                thread.status === 'unread'
                  ? 'font-semibold text-[#1a1c1e]'
                  : 'font-medium text-[#374151]'
              }`}
            >
              {thread.title}
            </span>
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-2 text-[11px] text-[#9ca3af]">
            {/* Category badge */}
            <span
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium"
              style={{
                backgroundColor: thread.category.color + '20',
                color: thread.category.color,
              }}
            >
              {thread.category.name}
            </span>

            {/* Author */}
            <span className="truncate">
              {thread.isAnonymous ? 'Anonymous' : thread.author.name}
              {(thread.author.role === 'instructor' || thread.author.role === 'tutor') &&
                !thread.isAnonymous && (
                  <span className="ml-1 text-[#4A90D9]">
                    {thread.author.role === 'instructor' ? '(Instructor)' : '(Tutor)'}
                  </span>
                )}
            </span>

            <span className="flex-shrink-0">{timeAgo}</span>
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-3 mt-1 text-[11px] text-[#9ca3af]">
            {thread.hearts > 0 && (
              <span className="flex items-center gap-0.5">
                <Heart size={10} className={thread.hearted ? 'text-red-500 fill-red-500' : ''} />
                {thread.hearts}
              </span>
            )}
            {thread.replyCount > 0 && (
              <span className="flex items-center gap-0.5">
                <MessageCircle size={10} />
                {thread.replyCount}
              </span>
            )}
            {thread.replies.some((r) => r.isEndorsed) && (
              <span className="flex items-center gap-0.5 text-[#4A90D9]">
                <Award size={10} />
                Endorsed
              </span>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}
