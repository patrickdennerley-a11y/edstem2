'use client';

import { useStore } from '@/store/useStore';
import {
  BookOpen,
  MessageSquare,
  BarChart3,
  Users,
  Settings,
  ChevronDown,
  GraduationCap,
} from 'lucide-react';

export default function CourseSidebar() {
  const { courses, activeCourse, setActiveCourse } = useStore();

  const activeCourses = courses.filter((c) => c.isActive);
  const archivedCourses = courses.filter((c) => !c.isActive);

  return (
    <div className="w-[68px] bg-[#2d2f31] flex flex-col items-center py-3 gap-1 border-r border-[#3a3c3e] flex-shrink-0">
      {/* Ed Logo */}
      <div className="w-10 h-10 rounded-lg bg-[#4A90D9] flex items-center justify-center mb-3 cursor-pointer hover:opacity-90 transition-opacity">
        <span className="text-white font-bold text-lg">Ed</span>
      </div>

      {/* Active courses */}
      {activeCourses.map((course) => (
        <button
          key={course.id}
          onClick={() => setActiveCourse(course)}
          className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-all cursor-pointer relative group ${
            activeCourse?.id === course.id
              ? 'ring-2 ring-white/50'
              : 'hover:ring-2 hover:ring-white/20'
          }`}
          style={{ backgroundColor: course.color }}
          title={`${course.code} - ${course.name}`}
        >
          <span className="text-white text-[11px] font-bold leading-tight text-center">
            {course.code.slice(0, 4)}
          </span>
          {/* Tooltip */}
          <div className="absolute left-full ml-2 px-2 py-1 bg-[#1a1c1e] text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
            {course.code} - {course.name}
          </div>
        </button>
      ))}

      {/* Separator */}
      <div className="w-6 h-px bg-[#4a4c4e] my-2" />

      {/* Archived */}
      {archivedCourses.map((course) => (
        <button
          key={course.id}
          onClick={() => setActiveCourse(course)}
          className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-all cursor-pointer opacity-50 hover:opacity-80 ${
            activeCourse?.id === course.id
              ? 'ring-2 ring-white/50 opacity-80'
              : ''
          }`}
          style={{ backgroundColor: course.color }}
          title={`${course.code} - ${course.name} (Archived)`}
        >
          <span className="text-white text-[11px] font-bold leading-tight text-center">
            {course.code.slice(0, 4)}
          </span>
        </button>
      ))}

      {/* Bottom icons */}
      <div className="mt-auto flex flex-col items-center gap-2">
        <button className="w-10 h-10 rounded-lg flex items-center justify-center text-[#9ca3af] hover:text-white hover:bg-[#3a3c3e] transition-all cursor-pointer">
          <Settings size={20} />
        </button>
        <div className="w-8 h-8 rounded-full bg-[#4A90D9] flex items-center justify-center cursor-pointer">
          <span className="text-white text-xs font-semibold">AC</span>
        </div>
      </div>
    </div>
  );
}
