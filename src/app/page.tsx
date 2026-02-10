'use client';

import CourseSidebar from '@/components/sidebar/CourseSidebar';
import CategorySidebar from '@/components/sidebar/CategorySidebar';
import ThreadList from '@/components/threads/ThreadList';
import ThreadView from '@/components/thread-view/ThreadView';
import NewThreadComposer from '@/components/composer/NewThreadComposer';

export default function Home() {
  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Course sidebar (leftmost narrow bar) */}
      <CourseSidebar />

      {/* Category sidebar */}
      <CategorySidebar />

      {/* Thread list */}
      <ThreadList />

      {/* Thread view */}
      <ThreadView />

      {/* Composer modal */}
      <NewThreadComposer />
    </div>
  );
}
