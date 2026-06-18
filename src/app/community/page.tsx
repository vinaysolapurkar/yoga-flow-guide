'use client';

import { useState, useEffect } from 'react';

interface Reply {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

interface Post {
  id: string;
  author: string;
  avatar: string;
  content: string;
  category: string;
  timestamp: string;
  likes: number;
  replies: Reply[];
  liked: boolean;
}

const defaultPosts: Post[] = [
  {
    id: '1',
    author: 'Ananya Sharma',
    avatar: 'AS',
    content: "Just completed my 30-day morning yoga challenge! Started with barely 10 minutes of Mountain Pose and today I held Warrior III for the entire 10 breaths without wobbling. The biggest shift wasn't physical — it was mental. I'm calmer, more patient at work, and sleeping better than I have in years. Has anyone else noticed that consistent practice changes your off-the-mat life first?",
    category: 'Progress Updates',
    timestamp: '2 hours ago',
    likes: 54,
    replies: [
      { id: 'r1', author: 'Mei Lin', content: "Absolutely! The mat is just the laboratory — the real experiment is your daily life. 30 days is a beautiful milestone. Congratulations!", timestamp: '1 hour ago' },
      { id: 'r2', author: 'David Torres', content: "This is exactly what happened to me around day 21. Something just clicks. The nervous system rewires. Keep going!", timestamp: '40 min ago' },
    ],
    liked: false,
  },
  {
    id: '2',
    author: 'Marcus Webb',
    avatar: 'MW',
    content: "Looking for accountability partners for the pranayama challenge! I'm committing to 15 minutes of Nadi Shodhana every morning for the next 21 days starting Monday. Anyone want to check in daily? My goal is to reduce anxiety and improve focus for work. Reply here and let's form a small group.",
    category: 'Community',
    timestamp: '5 hours ago',
    likes: 41,
    replies: [
      { id: 'r3', author: 'Priya Nair', content: "I'm in! I've been meaning to be consistent with alternate nostril breathing. What time are you practicing?", timestamp: '3 hours ago' },
      { id: 'r4', author: 'Sara Olsen', content: "Count me in too. I'll add Bhramari at the end of each session. Excited to see results!", timestamp: '2 hours ago' },
    ],
    liked: false,
  },
  {
    id: '3',
    author: 'Riya Patel',
    avatar: 'RP',
    content: "The backbends lesson was a breakthrough for me. I've always had tight hip flexors from sitting at a desk all day, and Camel Pose has been inaccessible for two years. Today I reached my heels in full Ustrasana for the first time. I actually cried — not from pain, but from the release. If you're struggling with chest openers, stay patient. The body opens in its own perfect timing.",
    category: 'Breakthroughs',
    timestamp: '1 day ago',
    likes: 97,
    replies: [
      { id: 'r5', author: 'Ananya Sharma', content: "Beautiful! That emotional release in backbends is real — the chest and heart area holds so much. Congratulations on your breakthrough!", timestamp: '20 hours ago' },
    ],
    liked: false,
  },
  {
    id: '4',
    author: 'James Foster',
    avatar: 'JF',
    content: "Question for the community: I've been practicing yoga for 6 months and I'm struggling with the meditation module. My mind is incredibly busy — I can focus for maybe 30 seconds before thoughts take over. Is this normal at 6 months? Am I doing something wrong? I feel like everyone else has it figured out.",
    category: 'Questions',
    timestamp: '1 day ago',
    likes: 63,
    replies: [
      { id: 'r6', author: 'Marcus Webb', content: "Completely normal — honestly, it never fully stops. The practice is noticing that you've wandered and returning. That moment of noticing IS meditation. The goal isn't a quiet mind, it's an aware mind.", timestamp: '22 hours ago' },
      { id: 'r7', author: 'Riya Patel', content: "I've been practicing for 4 years and my mind still wanders constantly. Meditation isn't the absence of thought — it's your relationship with thought. You're doing it right. Keep going. 🙏", timestamp: '18 hours ago' },
    ],
    liked: false,
  },
  {
    id: '5',
    author: 'Mei Lin',
    avatar: 'ML',
    content: "Week 3 of the course check-in: The sun salutation sequence is finally becoming second nature. What started as me counting each step and looking up instructions has become a moving meditation. 12 rounds this morning and I barely thought about the sequence at all — just breath and movement. This is what 'embodiment' means. Worth every moment of the awkward learning phase.",
    category: 'Progress Updates',
    timestamp: '2 days ago',
    likes: 88,
    replies: [],
    liked: false,
  },
];

const categories = ['All', 'Progress Updates', 'Breakthroughs', 'Questions', 'Community', 'Philosophy', 'Resources'];

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>(defaultPosts);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [newPost, setNewPost] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('Community');
  const [username, setUsername] = useState('');
  const [showNewPost, setShowNewPost] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('yfg_username');
      if (saved) setUsername(saved);
      const savedPosts = localStorage.getItem('yfg_community_posts');
      if (savedPosts) {
        const parsed = JSON.parse(savedPosts) as Post[];
        setPosts(parsed);
      }
    } catch {}
  }, []);

  const handlePost = () => {
    if (!newPost.trim() || !username.trim()) return;
    try {
      localStorage.setItem('yfg_username', username);
    } catch {}
    const post: Post = {
      id: Date.now().toString(),
      author: username,
      avatar: username.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2),
      content: newPost,
      category: newPostCategory,
      timestamp: 'Just now',
      likes: 0,
      replies: [],
      liked: false,
    };
    const updated = [post, ...posts];
    setPosts(updated);
    try {
      localStorage.setItem('yfg_community_posts', JSON.stringify(updated));
    } catch {}
    setNewPost('');
    setShowNewPost(false);
  };

  const handleLike = (postId: string) => {
    const updated = posts.map((p) =>
      p.id === postId ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked } : p
    );
    setPosts(updated);
    try {
      localStorage.setItem('yfg_community_posts', JSON.stringify(updated));
    } catch {}
  };

  const filtered = selectedCategory === 'All' ? posts : posts.filter((p) => p.category === selectedCategory);

  return (
    <main className="min-h-screen bg-[#FFF8F0]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#78350F] via-[#92400E] to-[#1C1917] pt-28 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold text-[#D97706] tracking-widest uppercase mb-3">
            YogaFlowGuide Community
          </p>
          <h1
            className="text-4xl md:text-5xl font-bold text-[#FFF8F0] mb-4 leading-tight"
            style={{ fontFamily: 'var(--font-playfair, serif)' }}
          >
            Practice Together
          </h1>
          <p className="text-xl text-stone-300 mb-6 max-w-2xl mx-auto">
            Connect with {(25000 + posts.length).toLocaleString()}+ yoga practitioners. Share your journey, ask questions, and grow together.
          </p>
          <button
            onClick={() => setShowNewPost(true)}
            className="px-8 py-3 bg-[#B45309] hover:bg-[#D97706] text-[#FFF8F0] font-bold rounded-full transition-all duration-200 hover:scale-[1.02] shadow-lg shadow-[#B45309]/30"
          >
            Share Your Journey
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                selectedCategory === cat
                  ? 'bg-[#B45309] text-[#FFF8F0]'
                  : 'bg-white text-stone-600 hover:bg-[#FEF3E2] hover:text-[#B45309] border border-[#B45309]/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* New Post Form */}
        {showNewPost && (
          <div className="bg-white rounded-2xl shadow-sm border border-[#B45309]/20 p-6 mb-8">
            <h3 className="text-lg font-semibold text-[#1C1917] mb-4" style={{ fontFamily: 'var(--font-playfair, serif)' }}>
              Share with the community
            </h3>
            {!username && (
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Your name"
                className="w-full px-4 py-3 border border-stone-200 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-[#B45309] text-[#1C1917]"
              />
            )}
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Share your progress, a breakthrough, a question, or something that's helped your practice..."
              rows={4}
              className="w-full px-4 py-3 border border-stone-200 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-[#B45309] resize-none text-[#1C1917]"
            />
            <div className="flex items-center justify-between flex-wrap gap-3">
              <select
                value={newPostCategory}
                onChange={(e) => setNewPostCategory(e.target.value)}
                className="px-4 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#B45309] text-[#1C1917]"
              >
                {categories.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowNewPost(false)}
                  className="px-4 py-2 text-stone-500 hover:text-stone-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePost}
                  className="px-6 py-2 bg-[#B45309] hover:bg-[#92400E] text-[#FFF8F0] font-semibold rounded-xl transition-colors"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Posts */}
        <div className="space-y-6">
          {filtered.map((post) => (
            <div key={post.id} className="bg-white rounded-2xl shadow-sm border border-[#B45309]/10 p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#B45309] to-[#92400E] flex items-center justify-center text-[#FFF8F0] font-bold text-sm shrink-0">
                  {post.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-semibold text-[#1C1917]">{post.author}</span>
                    <span className="px-2 py-0.5 bg-[#FEF3E2] text-[#92400E] text-xs rounded-full border border-[#B45309]/15">
                      {post.category}
                    </span>
                    <span className="text-stone-400 text-sm">{post.timestamp}</span>
                  </div>
                  <p className="text-stone-700 whitespace-pre-line leading-relaxed">{post.content}</p>
                  <div className="flex items-center gap-4 mt-4">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-1.5 text-sm transition-colors ${
                        post.liked ? 'text-[#B45309]' : 'text-stone-400 hover:text-[#B45309]'
                      }`}
                    >
                      <svg className="w-5 h-5" fill={post.liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      {post.likes}
                    </button>
                    <span className="text-sm text-stone-400">
                      {post.replies.length} {post.replies.length === 1 ? 'reply' : 'replies'}
                    </span>
                  </div>

                  {/* Replies */}
                  {post.replies.length > 0 && (
                    <div className="mt-4 ml-4 border-l-2 border-[#B45309]/10 pl-4 space-y-3">
                      {post.replies.map((reply) => (
                        <div key={reply.id}>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-[#1C1917] text-sm">{reply.author}</span>
                            <span className="text-stone-400 text-xs">{reply.timestamp}</span>
                          </div>
                          <p className="text-stone-600 text-sm leading-relaxed">{reply.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-5xl mb-4">🧘</p>
              <h3 className="text-xl font-semibold text-stone-700 mb-2">No posts in this category yet</h3>
              <p className="text-stone-500">Be the first to share in this category!</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
