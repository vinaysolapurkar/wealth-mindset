'use client';

import { useState, useEffect } from 'react';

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

interface Reply {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

const defaultPosts: Post[] = [
  {
    id: '1',
    author: 'Marcus Webb',
    avatar: 'MW',
    content: "Just completed the 30-day visualization challenge from Lesson 2. The results are incredible — I landed a client I'd been pursuing for 6 months. The daily practice of seeing the outcome before it happens genuinely rewired my approach to sales calls. Has anyone else experienced this kind of shift?",
    category: 'Success Stories',
    timestamp: '2 hours ago',
    likes: 47,
    replies: [
      { id: 'r1', author: 'Sarah Chen', content: "Absolutely! The visualization practice changed my pitch meetings completely. I go in with a different energy now.", timestamp: '1 hour ago' },
      { id: 'r2', author: 'James Morrison', content: "I'm on day 15 of the challenge. Starting to notice I'm more decisive and less anxious about outcomes. Keep going everyone!", timestamp: '45 min ago' },
    ],
    liked: false,
  },
  {
    id: '2',
    author: 'Priya Patel',
    avatar: 'PP',
    content: "Looking for mastermind group members! I'm a solopreneur building a digital marketing agency ($15K/month currently, targeting $50K). Need 3-4 people at similar stage who are serious about growth. Weekly Zoom calls, Thursday evenings EST. Reply if interested!",
    category: 'Mastermind',
    timestamp: '5 hours ago',
    likes: 32,
    replies: [
      { id: 'r3', author: 'David Foster', content: "I'm in! Running an e-commerce brand at similar revenue. DM me the details.", timestamp: '3 hours ago' },
      { id: 'r4', author: 'Elena Rodriguez', content: "This is exactly what I need. I'm at $12K/month with my consulting practice. Would love to join.", timestamp: '2 hours ago' },
    ],
    liked: false,
  },
  {
    id: '3',
    author: 'Thomas Grant',
    avatar: 'TG',
    content: "The fear audit exercise from Lesson 11 was a wake-up call. I scored an 8/10 on fear of criticism. No wonder I've been hiding behind my desk job instead of launching my side business. Today I registered my LLC and bought the domain. Fear acknowledged, action taken. 💪",
    category: 'Breakthroughs',
    timestamp: '1 day ago',
    likes: 89,
    replies: [
      { id: 'r5', author: 'Rachel Brooks', content: "That's HUGE! The fear audit was my turning point too. Once you name the fear, it loses power. Proud of you!", timestamp: '20 hours ago' },
    ],
    liked: false,
  },
  {
    id: '4',
    author: 'Olivia Sterling',
    avatar: 'OS',
    content: "Question for the community: How do you handle it when family members don't support your wealth-building journey? My parents think investing in courses and masterminds is 'wasting money.' I know this is the fear of criticism talking (theirs, not mine), but it still stings. Any advice?",
    category: 'Discussion',
    timestamp: '1 day ago',
    likes: 56,
    replies: [
      { id: 'r6', author: 'Michael Chang', content: "Don't share your goals with people who can't match your ambition. Protect your vision fiercely. Your mastermind group should be your sounding board, not family who don't understand the journey.", timestamp: '22 hours ago' },
      { id: 'r7', author: 'Marcus Webb', content: "Results speak louder than arguments. Keep your head down, do the work, and let your success be your response. My family came around after they saw the results.", timestamp: '18 hours ago' },
      { id: 'r8', author: 'Priya Patel', content: "I went through this exact thing. What helped: I stopped trying to convince them and just quietly executed. Two years later, my mom asked me to teach her about investing. Be patient. ❤️", timestamp: '15 hours ago' },
    ],
    liked: false,
  },
  {
    id: '5',
    author: 'David Foster',
    avatar: 'DF',
    content: "Week 4 check-in: My daily wealth practice is becoming automatic. Morning visualization + affirmations + plan review takes me 12 minutes now (started at 25). The auto-suggestion piece from Lesson 3 has been the most impactful — I genuinely notice my self-talk has shifted from 'I hope this works' to 'Here's how I'll make this work.' Compound effect is real.",
    category: 'Progress Updates',
    timestamp: '2 days ago',
    likes: 73,
    replies: [],
    liked: false,
  },
];

const categories = ['All', 'Success Stories', 'Mastermind', 'Breakthroughs', 'Discussion', 'Progress Updates', 'Resources'];

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>(defaultPosts);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [newPost, setNewPost] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('Discussion');
  const [username, setUsername] = useState('');
  const [showNewPost, setShowNewPost] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('wm_username');
    if (saved) setUsername(saved);
    const savedPosts = localStorage.getItem('wm_community_posts');
    if (savedPosts) {
      try {
        setPosts(JSON.parse(savedPosts));
      } catch {}
    }
  }, []);

  const handlePost = () => {
    if (!newPost.trim() || !username.trim()) return;
    localStorage.setItem('wm_username', username);
    const post: Post = {
      id: Date.now().toString(),
      author: username,
      avatar: username.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
      content: newPost,
      category: newPostCategory,
      timestamp: 'Just now',
      likes: 0,
      replies: [],
      liked: false,
    };
    const updated = [post, ...posts];
    setPosts(updated);
    localStorage.setItem('wm_community_posts', JSON.stringify(updated));
    setNewPost('');
    setShowNewPost(false);
  };

  const handleLike = (postId: string) => {
    const updated = posts.map(p =>
      p.id === postId ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked } : p
    );
    setPosts(updated);
    localStorage.setItem('wm_community_posts', JSON.stringify(updated));
  };

  const filtered = selectedCategory === 'All' ? posts : posts.filter(p => p.category === selectedCategory);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Wealth Builders Community
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            Connect with {(50000 + posts.length).toLocaleString()} wealth builders. Share wins, find mastermind partners, and grow together.
          </p>
          <button
            onClick={() => setShowNewPost(true)}
            className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition-colors"
          >
            Share Your Story
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* New Post Form */}
        {showNewPost && (
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-8 border border-amber-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Share with the community</h3>
            {!username && (
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Your name"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            )}
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Share your progress, ask a question, or find mastermind partners..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
            />
            <div className="flex items-center justify-between">
              <select
                value={newPostCategory}
                onChange={(e) => setNewPostCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {categories.filter(c => c !== 'All').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowNewPost(false)}
                  className="px-4 py-2 text-gray-500 hover:text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePost}
                  className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Posts */}
        <div className="space-y-6">
          {filtered.map(post => (
            <div key={post.id} className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {post.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-900">{post.author}</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-full">{post.category}</span>
                    <span className="text-gray-400 text-sm">{post.timestamp}</span>
                  </div>
                  <p className="text-gray-700 whitespace-pre-line">{post.content}</p>
                  <div className="flex items-center gap-4 mt-4">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-1 text-sm transition-colors ${
                        post.liked ? 'text-amber-500' : 'text-gray-400 hover:text-amber-500'
                      }`}
                    >
                      <svg className="w-5 h-5" fill={post.liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      {post.likes}
                    </button>
                    <span className="text-sm text-gray-400">{post.replies.length} replies</span>
                  </div>

                  {/* Replies */}
                  {post.replies.length > 0 && (
                    <div className="mt-4 ml-4 border-l-2 border-gray-100 pl-4 space-y-3">
                      {post.replies.map(reply => (
                        <div key={reply.id}>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-gray-900 text-sm">{reply.author}</span>
                            <span className="text-gray-400 text-xs">{reply.timestamp}</span>
                          </div>
                          <p className="text-gray-600 text-sm">{reply.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
