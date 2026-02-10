import { User, Category, Thread, Course } from '@/types';

export const currentUser: User = {
  id: 'user-1',
  name: 'Alex Chen',
  role: 'student',
  email: 'alex.chen@university.edu',
};

export const users: User[] = [
  currentUser,
  {
    id: 'user-2',
    name: 'Dr. Sarah Williams',
    role: 'instructor',
    email: 'sarah.williams@university.edu',
  },
  {
    id: 'user-3',
    name: 'James Rodriguez',
    role: 'tutor',
    email: 'james.r@university.edu',
  },
  {
    id: 'user-4',
    name: 'Emily Park',
    role: 'student',
    email: 'emily.p@university.edu',
  },
  {
    id: 'user-5',
    name: 'Michael Thompson',
    role: 'student',
    email: 'michael.t@university.edu',
  },
  {
    id: 'user-6',
    name: 'Priya Sharma',
    role: 'student',
    email: 'priya.s@university.edu',
  },
  {
    id: 'user-7',
    name: 'David Kim',
    role: 'tutor',
    email: 'david.k@university.edu',
  },
  {
    id: 'user-8',
    name: 'Sofia Martinez',
    role: 'student',
    email: 'sofia.m@university.edu',
  },
];

export const courses: Course[] = [
  {
    id: 'course-1',
    code: 'COMP2511',
    name: 'Object-Oriented Design & Programming',
    term: '25T1',
    color: '#4A90D9',
    isActive: true,
  },
  {
    id: 'course-2',
    code: 'COMP1531',
    name: 'Software Engineering Fundamentals',
    term: '25T1',
    color: '#E67E22',
    isActive: true,
  },
  {
    id: 'course-3',
    code: 'COMP3331',
    name: 'Computer Networks & Applications',
    term: '25T1',
    color: '#27AE60',
    isActive: true,
  },
  {
    id: 'course-4',
    code: 'MATH1081',
    name: 'Discrete Mathematics',
    term: '24T3',
    color: '#8E44AD',
    isActive: false,
  },
];

export const categories: Category[] = [
  { id: 'cat-1', name: 'General', color: '#6B7280' },
  { id: 'cat-2', name: 'Assignments', color: '#EF4444' },
  { id: 'cat-3', name: 'Lectures', color: '#3B82F6' },
  { id: 'cat-4', name: 'Labs', color: '#10B981' },
  { id: 'cat-5', name: 'Exams', color: '#F59E0B' },
  { id: 'cat-6', name: 'Project', color: '#8B5CF6' },
  { id: 'cat-7', name: 'Technical Help', color: '#EC4899' },
];

export const threads: Thread[] = [
  {
    id: 'thread-1',
    number: 247,
    title: 'Welcome to COMP2511 25T1!',
    content: `<p>Welcome to COMP2511 Object-Oriented Design &amp; Programming for Term 1, 2025!</p>
<p>This is the official Ed Discussion forum for our course. Please use this platform to:</p>
<ul>
<li>Ask questions about course content, assignments, and labs</li>
<li>Discuss concepts with your peers</li>
<li>Stay updated with announcements</li>
</ul>
<p><strong>Important links:</strong></p>
<ul>
<li>Course website: <a href="#">https://webcms3.cse.unsw.edu.au/COMP2511</a></li>
<li>Assignment specifications will be posted here</li>
<li>Lab exercises are available on the course website</li>
</ul>
<p>Please read the <strong>Ed Discussion Guidelines</strong> pinned below before posting. Be respectful and constructive in your discussions.</p>
<p>Best regards,<br/>Dr. Sarah Williams</p>`,
    type: 'announcement',
    status: 'read',
    category: categories[0],
    author: users[1],
    isAnonymous: false,
    isPinned: true,
    isEndorsed: false,
    isStarred: false,
    isWatched: true,
    hearts: 42,
    hearted: false,
    viewCount: 389,
    replyCount: 5,
    createdAt: '2025-02-10T09:00:00Z',
    updatedAt: '2025-02-10T09:00:00Z',
    replies: [
      {
        id: 'reply-1-1',
        author: users[3],
        content: '<p>Excited for this course! Looking forward to learning design patterns.</p>',
        createdAt: '2025-02-10T10:15:00Z',
        isAnswer: false,
        isEndorsed: false,
        hearts: 8,
        hearted: false,
        comments: [],
      },
    ],
  },
  {
    id: 'thread-2',
    number: 256,
    title: 'Assignment 1 - Design Patterns: Clarification on Strategy Pattern usage',
    content: `<p>Hi everyone,</p>
<p>I'm working on Assignment 1 and I'm a bit confused about when to use the Strategy Pattern vs the State Pattern. The spec says we need to implement a "flexible pricing system" for the online store.</p>
<p>My current understanding is:</p>
<ul>
<li><strong>Strategy Pattern</strong>: When the algorithm/behavior is selected at runtime by the client</li>
<li><strong>State Pattern</strong>: When the behavior changes automatically based on internal state</li>
</ul>
<p>For the pricing system, the discount type (percentage, flat, buy-one-get-one) seems like it could be either. The customer selects a coupon code (Strategy?), but the discount also depends on the membership tier (State?).</p>
<p>Can someone clarify which pattern is more appropriate here, or should I use both?</p>
<pre><code class="language-java">// My current approach - is this correct?
public interface PricingStrategy {
    double calculatePrice(double basePrice, Customer customer);
}

public class PercentageDiscount implements PricingStrategy {
    private double percentage;

    @Override
    public double calculatePrice(double basePrice, Customer customer) {
        return basePrice * (1 - percentage / 100);
    }
}</code></pre>
<p>Thanks in advance!</p>`,
    type: 'question',
    status: 'unresolved',
    category: categories[1],
    author: users[4],
    isAnonymous: false,
    isPinned: false,
    isEndorsed: false,
    isStarred: true,
    isWatched: false,
    hearts: 15,
    hearted: true,
    viewCount: 124,
    replyCount: 4,
    createdAt: '2025-02-14T14:30:00Z',
    updatedAt: '2025-02-14T18:45:00Z',
    replies: [
      {
        id: 'reply-2-1',
        author: users[2],
        content: `<p>Great question! You're on the right track with your analysis.</p>
<p>For this assignment, the <strong>Strategy Pattern</strong> is the primary pattern to use for the pricing/discount system. Here's why:</p>
<ul>
<li>The discount type is explicitly selected (via coupon code) — this is classic Strategy</li>
<li>The membership tier can also be modeled as a Strategy that's set when the customer's tier changes</li>
</ul>
<p>You could potentially combine both patterns, but for the scope of this assignment, Strategy alone should suffice. The State Pattern would be more appropriate for something like order processing (pending → confirmed → shipped → delivered).</p>
<p>Your code snippet looks good! Just make sure you're following the spec's requirements for the <code>Customer</code> class hierarchy too.</p>`,
        createdAt: '2025-02-14T15:20:00Z',
        isAnswer: true,
        isEndorsed: true,
        hearts: 12,
        hearted: false,
        comments: [
          {
            id: 'comment-2-1-1',
            author: users[4],
            content: '<p>Thank you so much! That makes a lot of sense. I\'ll stick with Strategy for the pricing and keep State in mind for the order flow.</p>',
            createdAt: '2025-02-14T15:45:00Z',
            hearts: 2,
            hearted: false,
          },
        ],
      },
      {
        id: 'reply-2-2',
        author: users[5],
        content: '<p>I had the same confusion! Just to add — I found the lecture slides from Week 3 really helpful for distinguishing between Strategy and State. The key diagram on slide 24 shows the structural difference clearly.</p>',
        createdAt: '2025-02-14T16:10:00Z',
        isAnswer: false,
        isEndorsed: false,
        hearts: 5,
        hearted: false,
        comments: [],
      },
    ],
  },
  {
    id: 'thread-3',
    number: 261,
    title: 'Lab 03 - Factory Pattern: Cannot compile starter code',
    content: `<p>I'm trying to compile the starter code for Lab 03 but I keep getting this error:</p>
<pre><code>src/factory/ShapeFactory.java:15: error: incompatible types: Shape cannot be converted to Circle
    Circle c = createShape("circle");
               ^</code></pre>
<p>I haven't modified anything yet. Is anyone else having this issue? I'm using Java 17 on my local machine.</p>
<p>My <code>javac</code> version output:</p>
<pre><code>$ javac --version
javac 17.0.9</code></pre>`,
    type: 'question',
    status: 'resolved',
    category: categories[3],
    author: users[5],
    isAnonymous: false,
    isPinned: false,
    isEndorsed: false,
    isStarred: false,
    isWatched: false,
    hearts: 3,
    hearted: false,
    viewCount: 67,
    replyCount: 3,
    createdAt: '2025-02-15T11:00:00Z',
    updatedAt: '2025-02-15T12:30:00Z',
    replies: [
      {
        id: 'reply-3-1',
        author: users[6],
        content: `<p>This is a known issue with the starter code. The return type of <code>createShape()</code> is <code>Shape</code> (the interface), so you need to cast it:</p>
<pre><code class="language-java">Circle c = (Circle) createShape("circle");</code></pre>
<p>Or better yet, use the interface type:</p>
<pre><code class="language-java">Shape c = createShape("circle");</code></pre>
<p>The latter is preferred since the whole point of the Factory Pattern is to program to an interface, not an implementation.</p>`,
        createdAt: '2025-02-15T11:30:00Z',
        isAnswer: true,
        isEndorsed: true,
        hearts: 9,
        hearted: false,
        comments: [
          {
            id: 'comment-3-1-1',
            author: users[5],
            content: '<p>That worked, thanks! And good point about programming to the interface — I\'ll use the Shape type.</p>',
            createdAt: '2025-02-15T11:45:00Z',
            hearts: 1,
            hearted: false,
          },
        ],
      },
    ],
  },
  {
    id: 'thread-4',
    number: 264,
    title: 'Week 4 Lecture - Observer Pattern: Real-world examples?',
    content: `<p>The lecture on Observer Pattern was really interesting! Dr. Williams mentioned that it's used extensively in real-world applications.</p>
<p>I was wondering if anyone could share some concrete examples of where they've seen the Observer Pattern used in practice? I understand the theory but would love to see how it's applied in actual production systems.</p>
<p>Some examples I've found so far:</p>
<ol>
<li>JavaScript event listeners (addEventListener)</li>
<li>React's state management (useState triggers re-renders)</li>
<li>Pub/sub messaging systems</li>
</ol>
<p>Would love to hear more!</p>`,
    type: 'post',
    status: 'read',
    category: categories[2],
    author: users[7],
    isAnonymous: false,
    isPinned: false,
    isEndorsed: false,
    isStarred: false,
    isWatched: false,
    hearts: 18,
    hearted: false,
    viewCount: 156,
    replyCount: 6,
    createdAt: '2025-02-16T08:30:00Z',
    updatedAt: '2025-02-16T22:15:00Z',
    replies: [
      {
        id: 'reply-4-1',
        author: users[1],
        content: `<p>Great examples! Here are a few more that we'll touch on in upcoming lectures:</p>
<ul>
<li><strong>Java Swing/JavaFX</strong> — UI components use listeners extensively (ActionListener, ChangeListener)</li>
<li><strong>Android LiveData</strong> — lifecycle-aware observable data holder</li>
<li><strong>Stock market tickers</strong> — multiple displays observe price changes</li>
<li><strong>Webhooks</strong> — services notify subscribers of events via HTTP callbacks</li>
</ul>
<p>The pattern is fundamental to event-driven architectures. We'll explore this more in Week 5 when we look at how Observer combines with other patterns.</p>`,
        createdAt: '2025-02-16T10:00:00Z',
        isAnswer: false,
        isEndorsed: true,
        hearts: 22,
        hearted: false,
        comments: [],
      },
      {
        id: 'reply-4-2',
        author: users[3],
        content: '<p>Another one: RxJava and reactive programming in general is basically the Observer Pattern on steroids. If anyone is interested, the ReactiveX documentation has great explanations.</p>',
        createdAt: '2025-02-16T14:20:00Z',
        isAnswer: false,
        isEndorsed: false,
        hearts: 7,
        hearted: false,
        comments: [],
      },
    ],
  },
  {
    id: 'thread-5',
    number: 268,
    title: 'Mid-term exam format and coverage',
    content: `<p>Hi all,</p>
<p>I wanted to confirm the mid-term exam details:</p>
<ul>
<li><strong>Date:</strong> Week 5 Friday (March 7th)</li>
<li><strong>Time:</strong> 6:00 PM - 8:00 PM</li>
<li><strong>Location:</strong> Ainsworth Building, various rooms (check your timetable)</li>
<li><strong>Format:</strong> Mix of multiple choice and short answer/code writing</li>
<li><strong>Coverage:</strong> Weeks 1-4 (up to and including Observer Pattern)</li>
</ul>
<p><strong>What to bring:</strong></p>
<ul>
<li>Student ID</li>
<li>Pens (blue or black ink)</li>
<li>No electronic devices</li>
</ul>
<p><strong>Topics to revise:</strong></p>
<ol>
<li>OO Principles (SOLID, encapsulation, polymorphism)</li>
<li>Strategy Pattern</li>
<li>State Pattern</li>
<li>Observer Pattern</li>
<li>Factory Method Pattern</li>
<li>UML Class Diagrams</li>
</ol>
<p>Past papers will be made available on the course website by Wednesday.</p>
<p>Good luck!</p>`,
    type: 'announcement',
    status: 'unread',
    category: categories[4],
    author: users[1],
    isAnonymous: false,
    isPinned: true,
    isEndorsed: false,
    isStarred: true,
    isWatched: true,
    hearts: 31,
    hearted: false,
    viewCount: 298,
    replyCount: 8,
    createdAt: '2025-02-17T09:00:00Z',
    updatedAt: '2025-02-17T15:00:00Z',
    replies: [
      {
        id: 'reply-5-1',
        author: users[3],
        content: '<p>Will the exam cover implementation details (actual Java code) or just conceptual understanding of the patterns?</p>',
        createdAt: '2025-02-17T10:30:00Z',
        isAnswer: false,
        isEndorsed: false,
        hearts: 14,
        hearted: false,
        comments: [
          {
            id: 'comment-5-1-1',
            author: users[1],
            content: '<p>Both! Expect to write small code snippets demonstrating pattern usage, and also conceptual questions about when/why to use certain patterns. Review the tutorial exercises as they\'re good practice for the exam format.</p>',
            createdAt: '2025-02-17T11:00:00Z',
            hearts: 8,
            hearted: false,
          },
        ],
      },
    ],
  },
  {
    id: 'thread-6',
    number: 271,
    title: 'Project: Team formation and topic selection',
    content: `<p>Hi everyone!</p>
<p>The course project is now open for team formation. Here are the details:</p>
<ul>
<li><strong>Team size:</strong> 3-4 members</li>
<li><strong>Formation deadline:</strong> End of Week 6 (March 14th)</li>
<li><strong>Topic proposals due:</strong> Week 7 (March 21st)</li>
</ul>
<p>Please use the "Find a Team" thread (pinned) if you're looking for team members.</p>
<p>For the project, you'll need to design and implement a medium-scale application that demonstrates at least 4 different design patterns. More details in the project specification document.</p>`,
    type: 'announcement',
    status: 'read',
    category: categories[5],
    author: users[1],
    isAnonymous: false,
    isPinned: true,
    isEndorsed: false,
    isStarred: false,
    isWatched: true,
    hearts: 19,
    hearted: false,
    viewCount: 234,
    replyCount: 12,
    createdAt: '2025-02-18T08:00:00Z',
    updatedAt: '2025-02-19T16:30:00Z',
    replies: [
      {
        id: 'reply-6-1',
        author: users[7],
        content: '<p>Looking for 1-2 more team members! We\'re thinking of building a task management app. DM me if interested 😊</p>',
        createdAt: '2025-02-18T12:00:00Z',
        isAnswer: false,
        isEndorsed: false,
        hearts: 3,
        hearted: false,
        comments: [
          {
            id: 'comment-6-1-1',
            author: users[0],
            content: '<p>Interested! I\'ll send you a message.</p>',
            createdAt: '2025-02-18T13:00:00Z',
            hearts: 1,
            hearted: false,
          },
        ],
      },
    ],
  },
  {
    id: 'thread-7',
    number: 275,
    title: 'How to properly implement Singleton in a multithreaded environment?',
    content: `<p>I'm reading about the Singleton Pattern and I understand the basic implementation, but I'm confused about thread safety.</p>
<p>The basic version isn't thread-safe:</p>
<pre><code class="language-java">public class DatabaseConnection {
    private static DatabaseConnection instance;

    private DatabaseConnection() {}

    public static DatabaseConnection getInstance() {
        if (instance == null) {
            instance = new DatabaseConnection();
        }
        return instance;
    }
}</code></pre>
<p>I've seen several approaches to fix this:</p>
<ol>
<li>Synchronized method (slow?)</li>
<li>Double-checked locking</li>
<li>Eager initialization</li>
<li>Enum-based singleton</li>
</ol>
<p>Which approach is recommended for this course, and which is best practice in the real world?</p>`,
    type: 'question',
    status: 'unread',
    category: categories[2],
    author: users[0],
    isAnonymous: false,
    isPinned: false,
    isEndorsed: false,
    isStarred: false,
    isWatched: true,
    hearts: 9,
    hearted: false,
    viewCount: 45,
    replyCount: 2,
    createdAt: '2025-02-19T16:00:00Z',
    updatedAt: '2025-02-19T17:30:00Z',
    replies: [
      {
        id: 'reply-7-1',
        author: users[2],
        content: `<p>For this course, any correct thread-safe implementation is fine. But here's a quick rundown:</p>
<ol>
<li><strong>Synchronized method</strong> — Simple but adds synchronization overhead on every call</li>
<li><strong>Double-checked locking</strong> — More efficient but tricky to get right (need <code>volatile</code>)</li>
<li><strong>Eager initialization</strong> — Simplest thread-safe approach, but creates instance even if never used</li>
<li><strong>Enum-based</strong> — Josh Bloch's recommended approach. Thread-safe, serialization-safe, and concise</li>
</ol>
<p>In practice, the <strong>enum approach</strong> is considered best practice in Java. But for the exam, knowing all four and their trade-offs is important.</p>`,
        createdAt: '2025-02-19T16:45:00Z',
        isAnswer: true,
        isEndorsed: false,
        hearts: 6,
        hearted: false,
        comments: [],
      },
    ],
  },
  {
    id: 'thread-8',
    number: 278,
    title: 'GitLab SSH key setup issues - Permission denied (publickey)',
    content: `<p>I'm trying to clone the assignment repo from GitLab but I keep getting:</p>
<pre><code>git@gitlab.cse.unsw.edu.au: Permission denied (publickey).
fatal: Could not read from remote repository.</code></pre>
<p>I've already added my SSH key to GitLab. I generated it with:</p>
<pre><code>ssh-keygen -t ed25519 -C "z5555555@unsw.edu.au"</code></pre>
<p>And added the contents of <code>~/.ssh/id_ed25519.pub</code> to GitLab → Preferences → SSH Keys.</p>
<p>What am I missing?</p>`,
    type: 'question',
    status: 'unresolved',
    category: categories[6],
    author: users[3],
    isAnonymous: false,
    isPinned: false,
    isEndorsed: false,
    isStarred: false,
    isWatched: false,
    hearts: 7,
    hearted: false,
    viewCount: 89,
    replyCount: 5,
    createdAt: '2025-02-19T20:00:00Z',
    updatedAt: '2025-02-20T08:15:00Z',
    replies: [
      {
        id: 'reply-8-1',
        author: users[6],
        content: `<p>Try running this to test your SSH connection:</p>
<pre><code>ssh -T git@gitlab.cse.unsw.edu.au</code></pre>
<p>Also make sure your SSH agent is running and has your key loaded:</p>
<pre><code>eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519</code></pre>
<p>If that doesn't work, check that you're using the UNSW GitLab (not regular gitlab.com) and that you're logged in with your zID.</p>`,
        createdAt: '2025-02-19T21:00:00Z',
        isAnswer: false,
        isEndorsed: false,
        hearts: 4,
        hearted: false,
        comments: [
          {
            id: 'comment-8-1-1',
            author: users[3],
            content: '<p>Running ssh-add fixed it! I forgot to add the key to the agent after generating it. Thanks!</p>',
            createdAt: '2025-02-19T21:30:00Z',
            hearts: 2,
            hearted: false,
          },
        ],
      },
    ],
  },
  {
    id: 'thread-9',
    number: 280,
    title: 'Assignment 1 extension request process?',
    content: `<p>I've been dealing with some personal circumstances and I was wondering what the process is for requesting an extension on Assignment 1?</p>
<p>I've looked at the course outline but couldn't find specific details. Should I email the course admin or is there a formal process through Special Consideration?</p>`,
    type: 'question',
    status: 'resolved',
    category: categories[1],
    author: users[7],
    isAnonymous: true,
    isPinned: false,
    isEndorsed: false,
    isStarred: false,
    isWatched: false,
    hearts: 4,
    hearted: false,
    viewCount: 56,
    replyCount: 2,
    createdAt: '2025-02-20T07:00:00Z',
    updatedAt: '2025-02-20T09:00:00Z',
    replies: [
      {
        id: 'reply-9-1',
        author: users[1],
        content: `<p>For extensions up to 2 days, please email the course admin at cs2511@cse.unsw.edu.au with your zID and reason.</p>
<p>For longer extensions or ongoing circumstances, please apply through <strong>Special Consideration</strong> via myUNSW. Documentation may be required.</p>
<p>If you'd like to discuss your situation privately, feel free to email me directly or come to my consultation hours (Tuesday 2-4pm, K17 Room 501).</p>`,
        createdAt: '2025-02-20T08:30:00Z',
        isAnswer: true,
        isEndorsed: true,
        hearts: 6,
        hearted: false,
        comments: [],
      },
    ],
  },
  {
    id: 'thread-10',
    number: 283,
    title: 'Study group for mid-term - anyone interested?',
    content: `<p>Hey everyone! I'm organizing a study group session for the upcoming mid-term exam. Planning to go through:</p>
<ul>
<li>All design patterns covered so far</li>
<li>SOLID principles with examples</li>
<li>Past paper questions</li>
<li>UML diagram practice</li>
</ul>
<p><strong>When:</strong> Wednesday March 5th, 4-7pm<br/>
<strong>Where:</strong> Ainsworth Building, Level 2, Room 202 (or online via Teams if there's enough interest)</p>
<p>Reply below if you're keen so I can gauge numbers!</p>`,
    type: 'post',
    status: 'read',
    category: categories[4],
    author: users[5],
    isAnonymous: false,
    isPinned: false,
    isEndorsed: false,
    isStarred: false,
    isWatched: false,
    hearts: 24,
    hearted: false,
    viewCount: 178,
    replyCount: 15,
    createdAt: '2025-02-20T10:00:00Z',
    updatedAt: '2025-02-20T22:00:00Z',
    replies: [
      {
        id: 'reply-10-1',
        author: users[3],
        content: '<p>Count me in! Would prefer in-person if possible. Should I bring anything?</p>',
        createdAt: '2025-02-20T11:00:00Z',
        isAnswer: false,
        isEndorsed: false,
        hearts: 2,
        hearted: false,
        comments: [],
      },
      {
        id: 'reply-10-2',
        author: users[0],
        content: '<p>Interested! An online option would be great for those of us who live far from campus.</p>',
        createdAt: '2025-02-20T12:30:00Z',
        isAnswer: false,
        isEndorsed: false,
        hearts: 5,
        hearted: false,
        comments: [
          {
            id: 'comment-10-2-1',
            author: users[5],
            content: '<p>Good idea — I\'ll set up a Teams meeting and share the link here once I have it. We\'ll do hybrid!</p>',
            createdAt: '2025-02-20T13:00:00Z',
            hearts: 3,
            hearted: false,
          },
        ],
      },
    ],
  },
  {
    id: 'thread-11',
    number: 285,
    title: 'Composite Pattern - When is it actually useful?',
    content: `<p>We just covered the Composite Pattern in today's lecture, and while I understand the structure (Component, Leaf, Composite), I'm struggling to see when it would be genuinely useful beyond the classic "file system" example.</p>
<p>Can someone provide some real-world scenarios where Composite would be the right choice? I want to make sure I can identify when to use it for the exam.</p>`,
    type: 'question',
    status: 'unresolved',
    category: categories[2],
    author: users[4],
    isAnonymous: false,
    isPinned: false,
    isEndorsed: false,
    isStarred: false,
    isWatched: false,
    hearts: 11,
    hearted: false,
    viewCount: 34,
    replyCount: 1,
    createdAt: '2025-02-20T15:30:00Z',
    updatedAt: '2025-02-20T15:30:00Z',
    replies: [
      {
        id: 'reply-11-1',
        author: users[2],
        content: `<p>Great question! Here are some practical examples:</p>
<ul>
<li><strong>UI Component trees</strong> — A Panel contains Buttons, Labels, and other Panels</li>
<li><strong>Organization hierarchies</strong> — Departments contain teams and individual employees</li>
<li><strong>Menu systems</strong> — A Menu can contain MenuItems and sub-Menus</li>
<li><strong>Mathematical expressions</strong> — An expression can be a number (leaf) or an operation on sub-expressions (composite)</li>
<li><strong>Graphics</strong> — Shapes can be grouped into compound shapes</li>
</ul>
<p>The key indicator is: "Do I need to treat individual objects and groups of objects uniformly?" If yes, Composite is likely a good fit.</p>`,
        createdAt: '2025-02-20T16:15:00Z',
        isAnswer: true,
        isEndorsed: false,
        hearts: 8,
        hearted: false,
        comments: [],
      },
    ],
  },
  {
    id: 'thread-12',
    number: 288,
    title: 'Lab 04 released - Composite and Iterator Patterns',
    content: `<p>Lab 04 is now available on the course website. This lab covers:</p>
<ul>
<li><strong>Exercise 1:</strong> Implement a file system using the Composite Pattern</li>
<li><strong>Exercise 2:</strong> Add an Iterator to traverse the file system</li>
<li><strong>Exercise 3:</strong> Extend with the Visitor Pattern (bonus)</li>
</ul>
<p>Due: Friday Week 5 (March 7th) at 5:00 PM.</p>
<p>Remember to push your code to GitLab before the deadline. Late submissions will receive a 10% penalty per day.</p>`,
    type: 'announcement',
    status: 'unread',
    category: categories[3],
    author: users[1],
    isAnonymous: false,
    isPinned: false,
    isEndorsed: false,
    isStarred: false,
    isWatched: false,
    hearts: 8,
    hearted: false,
    viewCount: 112,
    replyCount: 3,
    createdAt: '2025-02-21T06:00:00Z',
    updatedAt: '2025-02-21T10:00:00Z',
    replies: [],
  },
];
