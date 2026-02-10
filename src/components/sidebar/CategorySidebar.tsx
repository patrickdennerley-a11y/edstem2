'use client';

import { useStore } from '@/store/useStore';
import {
  MessageSquare,
  BarChart3,
  Users,
  BookOpen,
  FileText,
  Bell,
  Home,
  ChevronDown,
  GraduationCap,
} from 'lucide-react';

export default function CategorySidebar() {
  const {
    activeCourse,
    categories,
    activeCategory,
    setActiveCategory,
    activeFilter,
    setActiveFilter,
    threads,
  } = useStore();

  const unreadCount = threads.filter((t) => t.status === 'unread').length;

  return (
    <div className="w-[220px] bg-[#36393b] flex flex-col border-r border-[#3a3c3e] flex-shrink-0">
      {/* Course header */}
      <div className="px-4 py-3 border-b border-[#2d2f31]">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: activeCourse?.color || '#4A90D9' }}
          >
            <GraduationCap size={16} className="text-white" />
          </div>
          <div className="min-w-0">
            <div className="text-white font-semibold text-sm truncate">
              {activeCourse?.code || 'COMP2511'}
            </div>
            <div className="text-[#9ca3af] text-xs truncate">
              {activeCourse?.term || '25T1'}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-2 py-2">
        <NavItem
          icon={<MessageSquare size={16} />}
          label="Discussion"
          active={true}
          badge={unreadCount > 0 ? unreadCount : undefined}
        />
        <NavItem icon={<BookOpen size={16} />} label="Lessons" />
        <NavItem icon={<BarChart3 size={16} />} label="Analytics" />
        <NavItem icon={<Users size={16} />} label="People" />
        <NavItem icon={<FileText size={16} />} label="Course Admin" />
      </div>

      {/* Separator */}
      <div className="mx-3 h-px bg-[#4a4c4e] my-1" />

      {/* Filters */}
      <div className="px-2 py-1">
        <div className="px-3 py-1.5 text-[#7c8186] text-[11px] font-semibold uppercase tracking-wider">
          Filters
        </div>
        <FilterItem
          label="All Threads"
          filter="all"
          active={activeFilter === 'all' && !activeCategory}
          onClick={() => {
            setActiveFilter('all');
            setActiveCategory(null);
          }}
        />
        <FilterItem
          label="Unread"
          filter="unread"
          active={activeFilter === 'unread'}
          onClick={() => {
            setActiveFilter('unread');
            setActiveCategory(null);
          }}
          count={unreadCount}
        />
        <FilterItem
          label="Unresolved"
          filter="unresolved"
          active={activeFilter === 'unresolved'}
          onClick={() => {
            setActiveFilter('unresolved');
            setActiveCategory(null);
          }}
        />
        <FilterItem
          label="Starred"
          filter="starred"
          active={activeFilter === 'starred'}
          onClick={() => {
            setActiveFilter('starred');
            setActiveCategory(null);
          }}
        />
        <FilterItem
          label="Watching"
          filter="watching"
          active={activeFilter === 'watching'}
          onClick={() => {
            setActiveFilter('watching');
            setActiveCategory(null);
          }}
        />
        <FilterItem
          label="My Threads"
          filter="mine"
          active={activeFilter === 'mine'}
          onClick={() => {
            setActiveFilter('mine');
            setActiveCategory(null);
          }}
        />
        <FilterItem
          label="Staff Posts"
          filter="staff"
          active={activeFilter === 'staff'}
          onClick={() => {
            setActiveFilter('staff');
            setActiveCategory(null);
          }}
        />
        <FilterItem
          label="Endorsed"
          filter="endorsed"
          active={activeFilter === 'endorsed'}
          onClick={() => {
            setActiveFilter('endorsed');
            setActiveCategory(null);
          }}
        />
      </div>

      {/* Separator */}
      <div className="mx-3 h-px bg-[#4a4c4e] my-1" />

      {/* Categories */}
      <div className="px-2 py-1 flex-1 overflow-y-auto">
        <div className="px-3 py-1.5 text-[#7c8186] text-[11px] font-semibold uppercase tracking-wider">
          Categories
        </div>
        {categories.map((cat) => {
          const count = threads.filter((t) => t.category.id === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(activeCategory?.id === cat.id ? null : cat);
                setActiveFilter('all');
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md text-sm transition-colors cursor-pointer ${
                activeCategory?.id === cat.id
                  ? 'bg-[#4a4c4e] text-white'
                  : 'text-[#c4c7ca] hover:bg-[#3f4245] hover:text-white'
              }`}
            >
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: cat.color }}
              />
              <span className="truncate">{cat.name}</span>
              <span className="ml-auto text-xs text-[#7c8186]">{count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function NavItem({
  icon,
  label,
  active,
  badge,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: number;
}) {
  return (
    <button
      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors cursor-pointer ${
        active
          ? 'bg-[#4a4c4e] text-white font-medium'
          : 'text-[#c4c7ca] hover:bg-[#3f4245] hover:text-white'
      }`}
    >
      <span className={active ? 'text-white' : 'text-[#9ca3af]'}>{icon}</span>
      <span>{label}</span>
      {badge !== undefined && badge > 0 && (
        <span className="ml-auto bg-[#4A90D9] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
          {badge}
        </span>
      )}
    </button>
  );
}

function FilterItem({
  label,
  filter,
  active,
  onClick,
  count,
}: {
  label: string;
  filter: string;
  active: boolean;
  onClick: () => void;
  count?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md text-sm transition-colors cursor-pointer ${
        active
          ? 'bg-[#4a4c4e] text-white'
          : 'text-[#c4c7ca] hover:bg-[#3f4245] hover:text-white'
      }`}
    >
      <span className="truncate">{label}</span>
      {count !== undefined && count > 0 && (
        <span className="ml-auto text-xs text-[#7c8186]">{count}</span>
      )}
    </button>
  );
}
