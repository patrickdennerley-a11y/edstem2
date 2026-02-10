'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { ThreadType, Thread } from '@/types';
import { categories as allCategories } from '@/data/mock';
import { currentUser } from '@/data/mock';
import {
  X,
  HelpCircle,
  FileText,
  Megaphone,
  Bold,
  Italic,
  Code,
  List,
  ListOrdered,
  Link,
  Image,
  Minus,
  Quote,
} from 'lucide-react';

export default function NewThreadComposer() {
  const { isComposerOpen, composerType, closeComposer, addThread, categories, threads } = useStore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState<ThreadType>(composerType);
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [isAnonymous, setIsAnonymous] = useState(false);

  if (!isComposerOpen) return null;

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) return;

    const category = categories.find((c) => c.id === categoryId) || categories[0];
    const maxNumber = Math.max(...threads.map((t) => t.number), 0);

    const newThread: Thread = {
      id: `thread-new-${Date.now()}`,
      number: maxNumber + 1,
      title: title.trim(),
      content: `<p>${content}</p>`,
      type,
      status: 'read',
      category,
      author: currentUser,
      isAnonymous,
      isPinned: false,
      isEndorsed: false,
      isStarred: false,
      isWatched: true,
      hearts: 0,
      hearted: false,
      viewCount: 1,
      replyCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      replies: [],
    };

    addThread(newThread);
    setTitle('');
    setContent('');
    setIsAnonymous(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e7eb]">
          <h2 className="text-lg font-semibold text-[#1a1c1e]">New Thread</h2>
          <button
            onClick={closeComposer}
            className="text-[#9ca3af] hover:text-[#6b7280] p-1 rounded-md hover:bg-[#f3f4f6] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Type selector */}
        <div className="flex items-center gap-2 px-6 py-3 border-b border-[#e5e7eb] bg-[#fafbfc]">
          <TypeButton
            type="question"
            icon={<HelpCircle size={16} />}
            label="Question"
            active={type === 'question'}
            onClick={() => setType('question')}
          />
          <TypeButton
            type="post"
            icon={<FileText size={16} />}
            label="Post"
            active={type === 'post'}
            onClick={() => setType('post')}
          />
          <TypeButton
            type="announcement"
            icon={<Megaphone size={16} />}
            label="Announcement"
            active={type === 'announcement'}
            onClick={() => setType('announcement')}
          />
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {/* Category + Anonymous */}
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="block text-xs font-medium text-[#6b7280] mb-1">Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#e5e7eb] rounded-md text-sm text-[#1a1c1e] focus:outline-none focus:ring-2 focus:ring-[#4A90D9] focus:border-transparent cursor-pointer"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2 pt-5">
              <input
                type="checkbox"
                id="anonymous"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="rounded border-[#d1d5db] text-[#4A90D9] focus:ring-[#4A90D9] cursor-pointer"
              />
              <label htmlFor="anonymous" className="text-sm text-[#6b7280] cursor-pointer">
                Post anonymously
              </label>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-xs font-medium text-[#6b7280] mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a descriptive title..."
              className="w-full px-3 py-2 bg-white border border-[#e5e7eb] rounded-md text-sm text-[#1a1c1e] placeholder-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#4A90D9] focus:border-transparent"
            />
          </div>

          {/* Rich text toolbar */}
          <div>
            <label className="block text-xs font-medium text-[#6b7280] mb-1">Content</label>
            <div className="border border-[#e5e7eb] rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#4A90D9] focus-within:border-transparent">
              <div className="flex items-center gap-0.5 px-2 py-1.5 bg-[#f9fafb] border-b border-[#e5e7eb]">
                <ToolbarButton icon={<Bold size={15} />} title="Bold" />
                <ToolbarButton icon={<Italic size={15} />} title="Italic" />
                <ToolbarButton icon={<Code size={15} />} title="Code" />
                <div className="w-px h-5 bg-[#e5e7eb] mx-1" />
                <ToolbarButton icon={<List size={15} />} title="Bullet List" />
                <ToolbarButton icon={<ListOrdered size={15} />} title="Numbered List" />
                <ToolbarButton icon={<Quote size={15} />} title="Quote" />
                <div className="w-px h-5 bg-[#e5e7eb] mx-1" />
                <ToolbarButton icon={<Link size={15} />} title="Link" />
                <ToolbarButton icon={<Image size={15} />} title="Image" />
                <ToolbarButton icon={<Minus size={15} />} title="Divider" />
              </div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your thread content here..."
                className="w-full px-3 py-3 text-sm text-[#1a1c1e] placeholder-[#9ca3af] focus:outline-none resize-none min-h-[200px]"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#e5e7eb] bg-[#fafbfc]">
          <button
            onClick={closeComposer}
            className="px-4 py-2 text-sm font-medium text-[#6b7280] hover:text-[#374151] hover:bg-[#f3f4f6] rounded-md transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!title.trim() || !content.trim()}
            className="px-6 py-2 text-sm font-medium text-white bg-[#4A90D9] hover:bg-[#3a7bc8] disabled:bg-[#9ca3af] disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer"
          >
            Post Thread
          </button>
        </div>
      </div>
    </div>
  );
}

function TypeButton({
  type,
  icon,
  label,
  active,
  onClick,
}: {
  type: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  const colors: Record<string, string> = {
    question: active ? 'bg-[#eef2ff] text-[#6366f1] border-[#6366f1]' : 'bg-white text-[#6b7280] border-[#e5e7eb]',
    post: active ? 'bg-[#f3f4f6] text-[#374151] border-[#374151]' : 'bg-white text-[#6b7280] border-[#e5e7eb]',
    announcement: active ? 'bg-[#fffbeb] text-[#f59e0b] border-[#f59e0b]' : 'bg-white text-[#6b7280] border-[#e5e7eb]',
  };

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium border transition-colors cursor-pointer ${colors[type]}`}
    >
      {icon}
      {label}
    </button>
  );
}

function ToolbarButton({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <button
      title={title}
      className="p-1.5 text-[#6b7280] hover:text-[#374151] hover:bg-[#e5e7eb] rounded transition-colors cursor-pointer"
    >
      {icon}
    </button>
  );
}
