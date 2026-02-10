'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Thread, ThreadReply, ThreadComment } from '@/types';
import { formatDistanceToNow, format } from 'date-fns';
import {
  Heart,
  Star,
  Eye,
  Pin,
  CheckCircle2,
  Award,
  MessageCircle,
  MoreHorizontal,
  ChevronDown,
  ChevronUp,
  Send,
  HelpCircle,
  FileText,
  Megaphone,
  BookmarkCheck,
  X,
} from 'lucide-react';

export default function ThreadView() {
  const { selectedThread, toggleHeart, toggleStar, toggleWatch, togglePin, markResolved, toggleReplyHeart, addReply } =
    useStore();
  const [replyContent, setReplyContent] = useState('');

  if (!selectedThread) {
    return (
      <div className="flex-1 bg-[#fafbfc] flex items-center justify-center">
        <div className="text-center text-[#9ca3af]">
          <MessageCircle size={48} className="mx-auto mb-4 opacity-40" />
          <p className="text-lg font-medium">Select a thread to view</p>
          <p className="text-sm mt-1">Choose a thread from the list to read and reply</p>
        </div>
      </div>
    );
  }

  const thread = selectedThread;

  const handleSubmitReply = () => {
    if (!replyContent.trim()) return;
    addReply(thread.id, replyContent);
    setReplyContent('');
  };

  const getTypeLabel = () => {
    switch (thread.type) {
      case 'question':
        return (
          <span className="inline-flex items-center gap-1 text-[#6366f1] bg-[#eef2ff] px-2 py-0.5 rounded text-xs font-medium">
            <HelpCircle size={12} />
            Question
          </span>
        );
      case 'announcement':
        return (
          <span className="inline-flex items-center gap-1 text-[#f59e0b] bg-[#fffbeb] px-2 py-0.5 rounded text-xs font-medium">
            <Megaphone size={12} />
            Announcement
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[#6b7280] bg-[#f3f4f6] px-2 py-0.5 rounded text-xs font-medium">
            <FileText size={12} />
            Post
          </span>
        );
    }
  };

  return (
    <div className="flex-1 bg-[#fafbfc] flex flex-col min-w-0">
      {/* Thread header */}
      <div className="px-6 py-4 bg-white border-b border-[#e5e7eb]">
        <div className="flex items-center gap-2 mb-2">
          {getTypeLabel()}
          <span
            className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
            style={{
              backgroundColor: thread.category.color + '20',
              color: thread.category.color,
            }}
          >
            {thread.category.name}
          </span>
          <span className="text-xs text-[#9ca3af]">#{thread.number}</span>
          {thread.isPinned && (
            <span className="inline-flex items-center gap-1 text-[#8b5cf6] text-xs">
              <Pin size={12} className="fill-[#8b5cf6]" />
              Pinned
            </span>
          )}
          {thread.status === 'resolved' && (
            <span className="inline-flex items-center gap-1 text-[#10b981] text-xs">
              <CheckCircle2 size={12} />
              Resolved
            </span>
          )}
        </div>

        <h1 className="text-xl font-semibold text-[#1a1c1e] mb-2">{thread.title}</h1>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-[#6b7280]">
            <AuthorBadge
              name={thread.isAnonymous ? 'Anonymous' : thread.author.name}
              role={thread.isAnonymous ? undefined : thread.author.role}
            />
            <span>·</span>
            <span title={format(new Date(thread.createdAt), 'PPpp')}>
              {formatDistanceToNow(new Date(thread.createdAt), { addSuffix: true })}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Eye size={13} />
              {thread.viewCount}
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <ActionButton
              icon={<Heart size={16} className={thread.hearted ? 'fill-red-500 text-red-500' : ''} />}
              label={thread.hearts.toString()}
              active={thread.hearted}
              onClick={() => toggleHeart(thread.id)}
              activeColor="text-red-500"
            />
            <ActionButton
              icon={<Star size={16} className={thread.isStarred ? 'fill-[#f59e0b] text-[#f59e0b]' : ''} />}
              active={thread.isStarred}
              onClick={() => toggleStar(thread.id)}
              activeColor="text-[#f59e0b]"
            />
            <ActionButton
              icon={<Eye size={16} />}
              active={thread.isWatched}
              onClick={() => toggleWatch(thread.id)}
              activeColor="text-[#4A90D9]"
              label={thread.isWatched ? 'Watching' : undefined}
            />
            {thread.type === 'question' && thread.status !== 'resolved' && (
              <button
                onClick={() => markResolved(thread.id)}
                className="flex items-center gap-1 px-2 py-1 text-xs text-[#10b981] hover:bg-[#ecfdf5] rounded transition-colors cursor-pointer"
              >
                <CheckCircle2 size={14} />
                Mark Resolved
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Thread content + replies */}
      <div className="flex-1 overflow-y-auto">
        {/* Original post content */}
        <div className="px-6 py-5 bg-white border-b border-[#e5e7eb]">
          <div
            className="prose prose-sm max-w-none text-[#374151] thread-content"
            dangerouslySetInnerHTML={{ __html: thread.content }}
          />
        </div>

        {/* Replies */}
        <div className="px-6 py-4">
          {thread.replies.length > 0 && (
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-[#6b7280] mb-3">
                {thread.type === 'question' ? 'Answers' : 'Replies'} ({thread.replies.length})
              </h3>
              <div className="space-y-3">
                {thread.replies.map((reply) => (
                  <ReplyCard
                    key={reply.id}
                    reply={reply}
                    threadId={thread.id}
                    isQuestion={thread.type === 'question'}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reply composer */}
      <div className="px-6 py-4 bg-white border-t border-[#e5e7eb]">
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-[#4A90D9] flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-semibold">AC</span>
          </div>
          <div className="flex-1">
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder={thread.type === 'question' ? 'Write an answer...' : 'Write a reply...'}
              className="w-full px-3 py-2 bg-[#f3f4f6] border border-[#e5e7eb] rounded-lg text-sm text-[#1a1c1e] placeholder-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#4A90D9] focus:border-transparent resize-none"
              rows={3}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                  handleSubmitReply();
                }
              }}
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-[11px] text-[#9ca3af]">
                Ctrl+Enter to submit
              </span>
              <button
                onClick={handleSubmitReply}
                disabled={!replyContent.trim()}
                className="flex items-center gap-1.5 bg-[#4A90D9] hover:bg-[#3a7bc8] disabled:bg-[#9ca3af] disabled:cursor-not-allowed text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer"
              >
                <Send size={14} />
                {thread.type === 'question' ? 'Post Answer' : 'Reply'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReplyCard({
  reply,
  threadId,
  isQuestion,
}: {
  reply: ThreadReply;
  threadId: string;
  isQuestion: boolean;
}) {
  const { toggleReplyHeart } = useStore();
  const [showComments, setShowComments] = useState(true);

  return (
    <div
      className={`bg-white rounded-lg border ${
        reply.isAnswer && reply.isEndorsed
          ? 'border-[#10b981] ring-1 ring-[#10b981]/20'
          : reply.isAnswer
          ? 'border-[#4A90D9] ring-1 ring-[#4A90D9]/20'
          : 'border-[#e5e7eb]'
      }`}
    >
      {/* Answer/endorsed badge */}
      {reply.isAnswer && (
        <div
          className={`px-4 py-1.5 text-xs font-medium flex items-center gap-1.5 border-b ${
            reply.isEndorsed
              ? 'bg-[#ecfdf5] text-[#10b981] border-[#d1fae5]'
              : 'bg-[#eff6ff] text-[#4A90D9] border-[#dbeafe]'
          }`}
        >
          {reply.isEndorsed ? (
            <>
              <Award size={13} />
              Endorsed Answer
            </>
          ) : (
            <>
              <CheckCircle2 size={13} />
              {isQuestion ? 'Answer' : 'Reply'}
            </>
          )}
        </div>
      )}

      <div className="px-4 py-3">
        {/* Reply header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-sm">
            <AuthorBadge name={reply.author.name} role={reply.author.role} />
            <span className="text-[#9ca3af] text-xs">
              {formatDistanceToNow(new Date(reply.createdAt), { addSuffix: true })}
            </span>
          </div>
          <button
            onClick={() => toggleReplyHeart(threadId, reply.id)}
            className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-colors cursor-pointer ${
              reply.hearted
                ? 'text-red-500 bg-red-50'
                : 'text-[#9ca3af] hover:text-red-500 hover:bg-red-50'
            }`}
          >
            <Heart size={13} className={reply.hearted ? 'fill-red-500' : ''} />
            {reply.hearts > 0 && reply.hearts}
          </button>
        </div>

        {/* Reply content */}
        <div
          className="prose prose-sm max-w-none text-[#374151] thread-content"
          dangerouslySetInnerHTML={{ __html: reply.content }}
        />

        {/* Comments */}
        {reply.comments.length > 0 && (
          <div className="mt-3 pt-3 border-t border-[#f3f4f6]">
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-1 text-xs text-[#6b7280] hover:text-[#374151] mb-2 cursor-pointer"
            >
              {showComments ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              {reply.comments.length} comment{reply.comments.length !== 1 ? 's' : ''}
            </button>
            {showComments && (
              <div className="space-y-2 ml-3 pl-3 border-l-2 border-[#e5e7eb]">
                {reply.comments.map((comment) => (
                  <CommentItem key={comment.id} comment={comment} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function CommentItem({ comment }: { comment: ThreadComment }) {
  return (
    <div className="py-1.5">
      <div className="flex items-center gap-2 text-xs mb-1">
        <span className="font-medium text-[#374151]">{comment.author.name}</span>
        {(comment.author.role === 'instructor' || comment.author.role === 'tutor') && (
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#eff6ff] text-[#4A90D9] font-medium">
            {comment.author.role === 'instructor' ? 'Instructor' : 'Tutor'}
          </span>
        )}
        <span className="text-[#9ca3af]">
          {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
        </span>
      </div>
      <div
        className="text-sm text-[#374151] thread-content"
        dangerouslySetInnerHTML={{ __html: comment.content }}
      />
    </div>
  );
}

function AuthorBadge({ name, role }: { name: string; role?: string }) {
  const isStaff = role === 'instructor' || role === 'tutor';

  return (
    <div className="flex items-center gap-1.5">
      <div
        className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold text-white ${
          isStaff ? 'bg-[#4A90D9]' : 'bg-[#6b7280]'
        }`}
      >
        {name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)}
      </div>
      <span className="font-medium text-[#374151]">{name}</span>
      {isStaff && (
        <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#eff6ff] text-[#4A90D9] font-medium">
          {role === 'instructor' ? 'Instructor' : 'Tutor'}
        </span>
      )}
    </div>
  );
}

function ActionButton({
  icon,
  label,
  active,
  onClick,
  activeColor = 'text-[#4A90D9]',
}: {
  icon: React.ReactNode;
  label?: string;
  active: boolean;
  onClick: () => void;
  activeColor?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1 px-2 py-1.5 rounded-md text-sm transition-colors cursor-pointer ${
        active
          ? `${activeColor} bg-opacity-10`
          : 'text-[#9ca3af] hover:text-[#6b7280] hover:bg-[#f3f4f6]'
      }`}
    >
      {icon}
      {label && <span className="text-xs">{label}</span>}
    </button>
  );
}
