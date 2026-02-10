export type UserRole = 'student' | 'tutor' | 'instructor' | 'admin';

export interface User {
  id: string;
  name: string;
  avatar?: string;
  role: UserRole;
  email: string;
}

export type ThreadType = 'question' | 'post' | 'announcement';
export type ThreadStatus = 'unread' | 'read' | 'resolved' | 'unresolved';

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface ThreadReply {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  isAnswer: boolean;
  isEndorsed: boolean;
  hearts: number;
  hearted: boolean;
  comments: ThreadComment[];
}

export interface ThreadComment {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  hearts: number;
  hearted: boolean;
}

export interface Thread {
  id: string;
  number: number;
  title: string;
  content: string;
  type: ThreadType;
  status: ThreadStatus;
  category: Category;
  author: User;
  isAnonymous: boolean;
  isPinned: boolean;
  isEndorsed: boolean;
  isStarred: boolean;
  isWatched: boolean;
  hearts: number;
  hearted: boolean;
  viewCount: number;
  replyCount: number;
  createdAt: string;
  updatedAt: string;
  replies: ThreadReply[];
}

export interface Course {
  id: string;
  code: string;
  name: string;
  term: string;
  color: string;
  isActive: boolean;
}

export type FilterType =
  | 'all'
  | 'unread'
  | 'unresolved'
  | 'unanswered'
  | 'endorsed'
  | 'starred'
  | 'watching'
  | 'private'
  | 'public'
  | 'staff'
  | 'mine';

export type SortType = 'newest' | 'oldest' | 'most-hearts' | 'most-replies';
