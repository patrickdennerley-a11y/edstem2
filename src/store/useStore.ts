import { create } from 'zustand';
import { Thread, Course, Category, FilterType, SortType, ThreadType } from '@/types';
import { threads as mockThreads, courses as mockCourses, categories as mockCategories, currentUser } from '@/data/mock';

interface AppState {
  // Data
  threads: Thread[];
  courses: Course[];
  categories: Category[];

  // Selection
  activeCourse: Course | null;
  activeCategory: Category | null;
  selectedThread: Thread | null;
  activeFilter: FilterType;
  activeSort: SortType;
  searchQuery: string;

  // UI State
  isComposerOpen: boolean;
  composerType: ThreadType;

  // Actions
  setActiveCourse: (course: Course | null) => void;
  setActiveCategory: (category: Category | null) => void;
  setSelectedThread: (thread: Thread | null) => void;
  setActiveFilter: (filter: FilterType) => void;
  setActiveSort: (sort: SortType) => void;
  setSearchQuery: (query: string) => void;
  openComposer: (type?: ThreadType) => void;
  closeComposer: () => void;

  // Thread actions
  toggleHeart: (threadId: string) => void;
  toggleStar: (threadId: string) => void;
  toggleWatch: (threadId: string) => void;
  togglePin: (threadId: string) => void;
  markResolved: (threadId: string) => void;
  markRead: (threadId: string) => void;
  toggleReplyHeart: (threadId: string, replyId: string) => void;
  addThread: (thread: Thread) => void;
  addReply: (threadId: string, content: string) => void;

  // Computed
  filteredThreads: () => Thread[];
}

export const useStore = create<AppState>((set, get) => ({
  threads: mockThreads,
  courses: mockCourses,
  categories: mockCategories,

  activeCourse: mockCourses[0],
  activeCategory: null,
  selectedThread: null,
  activeFilter: 'all',
  activeSort: 'newest',
  searchQuery: '',

  isComposerOpen: false,
  composerType: 'question',

  setActiveCourse: (course) => set({ activeCourse: course, selectedThread: null }),
  setActiveCategory: (category) => set({ activeCategory: category, selectedThread: null }),
  setSelectedThread: (thread) => {
    if (thread && thread.status === 'unread') {
      set((state) => ({
        selectedThread: { ...thread, status: 'read' as const },
        threads: state.threads.map((t) =>
          t.id === thread.id ? { ...t, status: 'read' as const } : t
        ),
      }));
    } else {
      set({ selectedThread: thread });
    }
  },
  setActiveFilter: (filter) => set({ activeFilter: filter }),
  setActiveSort: (sort) => set({ activeSort: sort }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  openComposer: (type = 'question') => set({ isComposerOpen: true, composerType: type }),
  closeComposer: () => set({ isComposerOpen: false }),

  toggleHeart: (threadId) =>
    set((state) => ({
      threads: state.threads.map((t) =>
        t.id === threadId
          ? { ...t, hearted: !t.hearted, hearts: t.hearted ? t.hearts - 1 : t.hearts + 1 }
          : t
      ),
      selectedThread:
        state.selectedThread?.id === threadId
          ? {
              ...state.selectedThread,
              hearted: !state.selectedThread.hearted,
              hearts: state.selectedThread.hearted
                ? state.selectedThread.hearts - 1
                : state.selectedThread.hearts + 1,
            }
          : state.selectedThread,
    })),

  toggleStar: (threadId) =>
    set((state) => ({
      threads: state.threads.map((t) =>
        t.id === threadId ? { ...t, isStarred: !t.isStarred } : t
      ),
      selectedThread:
        state.selectedThread?.id === threadId
          ? { ...state.selectedThread, isStarred: !state.selectedThread.isStarred }
          : state.selectedThread,
    })),

  toggleWatch: (threadId) =>
    set((state) => ({
      threads: state.threads.map((t) =>
        t.id === threadId ? { ...t, isWatched: !t.isWatched } : t
      ),
      selectedThread:
        state.selectedThread?.id === threadId
          ? { ...state.selectedThread, isWatched: !state.selectedThread.isWatched }
          : state.selectedThread,
    })),

  togglePin: (threadId) =>
    set((state) => ({
      threads: state.threads.map((t) =>
        t.id === threadId ? { ...t, isPinned: !t.isPinned } : t
      ),
      selectedThread:
        state.selectedThread?.id === threadId
          ? { ...state.selectedThread, isPinned: !state.selectedThread.isPinned }
          : state.selectedThread,
    })),

  markResolved: (threadId) =>
    set((state) => ({
      threads: state.threads.map((t) =>
        t.id === threadId ? { ...t, status: 'resolved' } : t
      ),
      selectedThread:
        state.selectedThread?.id === threadId
          ? { ...state.selectedThread, status: 'resolved' }
          : state.selectedThread,
    })),

  markRead: (threadId) =>
    set((state) => ({
      threads: state.threads.map((t) =>
        t.id === threadId ? { ...t, status: 'read' } : t
      ),
    })),

  toggleReplyHeart: (threadId, replyId) =>
    set((state) => {
      const updateReplies = (thread: Thread) => ({
        ...thread,
        replies: thread.replies.map((r) =>
          r.id === replyId
            ? { ...r, hearted: !r.hearted, hearts: r.hearted ? r.hearts - 1 : r.hearts + 1 }
            : r
        ),
      });
      return {
        threads: state.threads.map((t) => (t.id === threadId ? updateReplies(t) : t)),
        selectedThread:
          state.selectedThread?.id === threadId
            ? updateReplies(state.selectedThread)
            : state.selectedThread,
      };
    }),

  addThread: (thread) =>
    set((state) => ({
      threads: [thread, ...state.threads],
      isComposerOpen: false,
    })),

  addReply: (threadId, content) =>
    set((state) => {
      const newReply = {
        id: `reply-new-${Date.now()}`,
        author: currentUser,
        content: `<p>${content}</p>`,
        createdAt: new Date().toISOString(),
        isAnswer: false,
        isEndorsed: false,
        hearts: 0,
        hearted: false,
        comments: [],
      };
      const updateThread = (t: Thread) => ({
        ...t,
        replies: [...t.replies, newReply],
        replyCount: t.replyCount + 1,
        updatedAt: new Date().toISOString(),
      });
      return {
        threads: state.threads.map((t) => (t.id === threadId ? updateThread(t) : t)),
        selectedThread:
          state.selectedThread?.id === threadId
            ? updateThread(state.selectedThread)
            : state.selectedThread,
      };
    }),

  filteredThreads: () => {
    const state = get();
    let filtered = [...state.threads];

    // Filter by category
    if (state.activeCategory) {
      filtered = filtered.filter((t) => t.category.id === state.activeCategory!.id);
    }

    // Filter by search
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.content.toLowerCase().includes(query) ||
          t.author.name.toLowerCase().includes(query)
      );
    }

    // Filter by type
    switch (state.activeFilter) {
      case 'unread':
        filtered = filtered.filter((t) => t.status === 'unread');
        break;
      case 'unresolved':
        filtered = filtered.filter((t) => t.type === 'question' && t.status !== 'resolved');
        break;
      case 'unanswered':
        filtered = filtered.filter((t) => t.type === 'question' && t.replyCount === 0);
        break;
      case 'endorsed':
        filtered = filtered.filter((t) => t.isEndorsed || t.replies.some((r) => r.isEndorsed));
        break;
      case 'starred':
        filtered = filtered.filter((t) => t.isStarred);
        break;
      case 'watching':
        filtered = filtered.filter((t) => t.isWatched);
        break;
      case 'staff':
        filtered = filtered.filter(
          (t) => t.author.role === 'instructor' || t.author.role === 'tutor'
        );
        break;
      case 'mine':
        filtered = filtered.filter((t) => t.author.id === currentUser.id);
        break;
    }

    // Sort - pinned always first
    const pinned = filtered.filter((t) => t.isPinned);
    const unpinned = filtered.filter((t) => !t.isPinned);

    switch (state.activeSort) {
      case 'newest':
        unpinned.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
        break;
      case 'oldest':
        unpinned.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case 'most-hearts':
        unpinned.sort((a, b) => b.hearts - a.hearts);
        break;
      case 'most-replies':
        unpinned.sort((a, b) => b.replyCount - a.replyCount);
        break;
    }

    return [...pinned, ...unpinned];
  },
}));
