import React, { useState } from 'react';
import { CommunityPost, SportType } from '../types';
import { MessageSquare, Heart, Share2, Send, Plus, Users, Compass, Flame } from 'lucide-react';

interface CommunityProps {
  posts: CommunityPost[];
  onAddPost: (post: CommunityPost) => void;
  onLikePost: (id: string) => void;
  onAddComment: (postId: string, commentContent: string) => void;
  currentUserName?: string;
  currentUserRole?: string;
}

export default function MobileCommunity({
  posts,
  onAddPost,
  onLikePost,
  onAddComment,
  currentUserName = 'Athlete User',
  currentUserRole = 'Athlete'
}: CommunityProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'following' | 'groups'>('all');
  
  // Custom posting form states
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [postContent, setPostContent] = useState('');
  const [postSport, setPostSport] = useState<SportType>('Cricket');
  const [postCity, setPostCity] = useState('Mumbai');
  const [joinNotice, setJoinNotice] = useState<string | null>(null);

  // Comment input box mapping
  const [commentInputs, setCommentInputs] = useState<{ [postId: string]: string }>({});

  const sportsList: SportType[] = ['Cricket', 'Football', 'Hockey', 'Badminton', 'Kabaddi', 'Basketball', 'Volleyball'];
  const cities = ['Mumbai', 'Bengaluru', 'Delhi', 'Pune', 'Chennai', 'Hyderabad'];

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postContent.trim()) return;

    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      author: {
        name: currentUserName,
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop',
        role: currentUserRole
      },
      content: postContent,
      sport: postSport,
      city: postCity,
      likes: 1,
      comments: [],
      time: 'Just now',
      likedByMe: true
    };

    onAddPost(newPost);
    setPostContent('');
    setShowCreatePost(false);
  };

  const handleSendComment = (postId: string) => {
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;

    onAddComment(postId, text);
    setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
  };

  const filteredPosts = posts.filter((p) => {
    if (activeTab === 'following') return p.author.role === 'Coach' || p.likedByMe; // simulated following filter
    return true;
  });

  return (
    <div className="flex flex-col h-full bg-[#080D18] text-white overflow-y-auto px-4 sm:px-6 md:px-8 py-5 pb-24 select-none max-w-7xl mx-auto w-full">
      
      {/* Page Header Banner in Vibrant Pink Gradient matching Home Quick Action */}
      <div className="bg-gradient-to-br from-[#831843] via-[#9D174D] to-[#500724] p-6 sm:p-7 rounded-3xl border border-pink-400/40 shadow-[0_16px_45px_rgba(236,72,153,0.28)] relative overflow-hidden transition-all duration-500 mb-6 group">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-white bg-black/35 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 inline-flex items-center gap-1.5 shadow-sm">
                <MessageSquare className="w-3.5 h-3.5 text-pink-300" />
                Grassroots Hub & Community
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-2 drop-shadow-sm">
              Grassroots Sports Community
            </h2>
            <p className="text-xs sm:text-sm text-white/90 mt-1 leading-relaxed max-w-2xl">
              Connect with local sports clubs, arrange friendly fixtures, discuss match-days, and share training milestones.
            </p>
          </div>

          <button
            id="btn-trigger-create-post"
            onClick={() => setShowCreatePost(!showCreatePost)}
            className="px-4 py-2.5 bg-white text-pink-950 hover:bg-pink-50 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-xl active:scale-95 flex items-center gap-1.5 self-start sm:self-auto cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" /> {showCreatePost ? 'Close Composer' : 'Draft Post'}
          </button>
        </div>
      </div>

      {/* CREATE POST FLOATING FORM */}
      {showCreatePost && (
        <form onSubmit={handleCreatePost} className="bg-[#0E1526] border border-pink-400/40 rounded-3xl p-5 space-y-3.5 mb-6 shadow-2xl shadow-pink-950/30 animate-slide-up">
          <div className="flex justify-between items-center border-b border-white/10 pb-2">
            <span className="text-xs font-black text-pink-300 uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-pink-400" />
              Draft Community Post
            </span>
            <button type="button" onClick={() => setShowCreatePost(false)} className="text-white/60 hover:text-white text-xs font-bold cursor-pointer">
              Cancel
            </button>
          </div>
          <textarea
            required
            rows={3}
            placeholder="Share turf booking needs, drill highlights, or ask coaching queries..."
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            className="w-full bg-[#080D18] p-3 rounded-2xl border border-white/15 text-xs focus:outline-none focus:border-pink-400 text-white placeholder-white/40 resize-none font-medium"
          />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] text-white/80 uppercase mb-1 font-bold">Select Sport tag</label>
              <select
                value={postSport}
                onChange={(e) => setPostSport(e.target.value as SportType)}
                className="w-full h-9 px-2.5 bg-[#080D18] rounded-xl border border-white/15 text-xs text-white focus:outline-none focus:border-pink-400"
              >
                {sportsList.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] text-white/80 uppercase mb-1 font-bold">Your City</label>
              <select
                value={postCity}
                onChange={(e) => setPostCity(e.target.value)}
                className="w-full h-9 px-2.5 bg-[#080D18] rounded-xl border border-white/15 text-xs text-white focus:outline-none focus:border-pink-400"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="w-full h-11 bg-gradient-to-r from-pink-600 via-rose-600 to-pink-800 hover:from-pink-500 hover:to-rose-500 text-white font-black text-xs rounded-2xl flex items-center justify-center gap-1.5 shadow-xl shadow-pink-500/25 transition-all cursor-pointer active:scale-98"
          >
            <Send className="w-3.5 h-3.5" /> Broadcast to Grassroots Network
          </button>
        </form>
      )}

      {/* Tabs list */}
      <div className="flex border-b border-white/10 mb-5">
        {[
          { key: 'all', label: 'All Feeds' },
          { key: 'following', label: 'Following' },
          { key: 'groups', label: 'Local Forums' }
        ].map((tab) => (
          <button
            key={tab.key}
            id={`comm-tab-${tab.key}`}
            onClick={() => setActiveTab(tab.key as any)}
            className={`flex-1 pb-3 text-xs font-black text-center border-b-2 transition-all cursor-pointer ${
              activeTab === tab.key
                ? 'border-pink-500 text-pink-300'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'groups' ? (
        /* SPONTANEOUS GROUPS AND MATCHDAY DEBATE CHANNELS */
        <div className="space-y-4">
          {/* Matchday Debates */}
          <div className="bg-brand-card p-4 sm:p-5 rounded-2xl border border-brand-border">
            <h3 className="text-xs font-black text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-rose-500 animate-pulse" /> Active Match-Day Threads
            </h3>
            <div className="space-y-3">
              {[
                {
                  title: 'Mumbai Grassroots Cup Finals: Blasters vs Titans',
                  activity: '142 active players',
                  tag: 'Mumbai Team Colors',
                  gradient: 'bg-gradient-to-br from-[#0A192F] via-[#0D2847] to-[#1E3A8A]',
                  border: 'border-blue-500/40 hover:border-blue-300',
                  shadow: 'shadow-[0_8px_20px_rgba(37,99,235,0.25)] hover:shadow-[0_12px_28px_rgba(37,99,235,0.45)]'
                },
                {
                  title: 'Pune vs Lucknow Badminton Singles Championship',
                  activity: '58 active players',
                  tag: 'Lucknow Team Colors',
                  gradient: 'bg-gradient-to-br from-[#581C87] via-[#6B21A8] to-[#3B0764]',
                  border: 'border-purple-500/40 hover:border-purple-300',
                  shadow: 'shadow-[0_8px_20px_rgba(168,85,247,0.25)] hover:shadow-[0_12px_28px_rgba(168,85,247,0.45)]'
                }
              ].map((th, idx) => (
                <div
                  key={idx}
                  className={`group relative overflow-hidden p-4 rounded-xl ${th.gradient} border ${th.border} ${th.shadow} cursor-pointer transition-all duration-300 hover:-translate-y-1 active:scale-[0.99]`}
                  onClick={() => setJoinNotice(`Joined discussion thread: "${th.title}".`)}
                >
                  {/* Subtle ambient light reflection in top corner */}
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>

                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="inline-block text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-white/20 border border-white/30 text-white backdrop-blur-sm mb-1.5">
                        {th.tag}
                      </span>
                      <h4 className="text-xs sm:text-sm font-black text-white leading-snug drop-shadow-sm">{th.title}</h4>
                    </div>
                    <span className="text-[10px] text-white/90 font-mono flex items-center gap-1.5 shrink-0 bg-white/10 px-2.5 py-1 rounded-lg border border-white/20 self-start sm:self-auto backdrop-blur-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                      {th.activity} debating
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Local Sport and City Hubs */}
          <div className="bg-brand-card p-4 sm:p-5 rounded-2xl border border-brand-border">
            <h3 className="text-xs font-black text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-blue-400" /> City Forums & Clubs
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  name: 'Mumbai Sports Network',
                  count: 'Official Hub',
                  city: 'Mumbai',
                  gradient: 'bg-gradient-to-br from-[#0A192F] via-[#0D2847] to-[#1E3A8A]',
                  border: 'border-blue-500/40 hover:border-blue-300',
                  shadow: 'shadow-[0_8px_20px_rgba(37,99,235,0.25)] hover:shadow-[0_12px_28px_rgba(37,99,235,0.45)]'
                },
                {
                  name: 'Chennai Grassroots Club',
                  count: 'Official Hub',
                  city: 'Chennai',
                  gradient: 'bg-gradient-to-br from-[#854D0E] via-[#A16207] to-[#451A03]',
                  border: 'border-amber-400/50 hover:border-amber-300',
                  shadow: 'shadow-[0_8px_20px_rgba(245,158,11,0.25)] hover:shadow-[0_12px_28px_rgba(245,158,11,0.45)]'
                },
                {
                  name: 'RCB Bengaluru Turf Hub',
                  count: 'Official Hub',
                  city: 'RCB Bengaluru',
                  gradient: 'bg-gradient-to-br from-[#7F1D1D] via-[#991B1B] to-[#450A0A]',
                  border: 'border-red-500/40 hover:border-red-300',
                  shadow: 'shadow-[0_8px_20px_rgba(239,68,68,0.25)] hover:shadow-[0_12px_28px_rgba(239,68,68,0.45)]'
                },
                {
                  name: 'Lucknow Super Giants Hub',
                  count: 'Official Hub',
                  city: 'Lucknow',
                  gradient: 'bg-gradient-to-br from-[#581C87] via-[#6B21A8] to-[#3B0764]',
                  border: 'border-purple-500/40 hover:border-purple-300',
                  shadow: 'shadow-[0_8px_20px_rgba(168,85,247,0.25)] hover:shadow-[0_14px_32px_rgba(168,85,247,0.45)]'
                }
              ].map((g, idx) => (
                <div
                  key={idx}
                  className={`group relative overflow-hidden p-4 rounded-2xl ${g.gradient} border ${g.border} ${g.shadow} text-center flex flex-col justify-center items-center cursor-pointer transition-all duration-300 hover:-translate-y-1.5 active:scale-95`}
                  onClick={() => setJoinNotice(`Subscribed to ${g.name}. You will receive match alerts.`)}
                >
                  {/* Subtle ambient light reflection in top corner */}
                  <div className="absolute -top-6 -right-6 w-20 h-20 bg-white/10 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>

                  <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center mb-2 shadow-inner backdrop-blur-sm group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 relative z-10">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-xs font-black text-white truncate w-full relative z-10 drop-shadow-sm">{g.name}</h4>
                  <span className="text-[10px] font-medium text-white/90 mt-1 relative z-10">{g.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* REGULAR POSTS FEED */
        <div className="space-y-4">
          {joinNotice && (
            <div className="p-3 bg-brand-primary/10 border border-brand-primary/30 rounded-xl text-xs text-brand-primary font-bold flex justify-between items-center">
              <span>{joinNotice}</span>
              <button onClick={() => setJoinNotice(null)} className="text-text-muted hover:text-white">✕</button>
            </div>
          )}

          {filteredPosts.length === 0 ? (
            <div className="relative overflow-hidden p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#831843] via-[#9D174D] to-[#500724] border border-pink-400/40 text-center flex flex-col items-center justify-center shadow-[0_16px_45px_rgba(236,72,153,0.28)] hover:shadow-[0_20px_50px_rgba(236,72,153,0.45)] hover:-translate-y-1 transition-all duration-300 group">
              {/* Subtle glowing ambient reflection */}
              <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500"></div>

              {/* Icon Container */}
              <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 text-white flex items-center justify-center mb-3 shadow-inner backdrop-blur-sm relative z-10 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                <MessageSquare className="w-7 h-7 text-white" />
              </div>

              {/* Heading (White text, unchanged) */}
              <h4 className="text-base font-black text-white relative z-10">No community posts yet</h4>

              {/* Description (White text, unchanged) */}
              <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-sm relative z-10 leading-relaxed font-medium">
                Share tournament updates, turf bookings, trials, or training milestones with the grassroots community.
              </p>

              {/* Action Button (White text, unchanged) */}
              <button
                type="button"
                onClick={() => setShowCreatePost(true)}
                className="mt-4 px-5 py-2.5 bg-white text-pink-950 hover:bg-pink-50 font-black rounded-2xl text-xs sm:text-sm shadow-xl transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer relative z-10"
              >
                <Plus className="w-4 h-4" /> Create First Post
              </button>
            </div>
          ) : (
            filteredPosts.map((post) => (
            <div
              key={post.id}
              id={`post-card-${post.id}`}
              className="bg-[#0E1526] rounded-3xl p-5 border border-white/10 hover:border-pink-400/50 hover:shadow-[0_12px_36px_rgba(236,72,153,0.18)] transition-all space-y-3.5 shadow-lg group"
            >
              {/* Post Header */}
              <div className="flex items-start gap-3">
                <img
                  src={post.author.avatarUrl}
                  alt={post.author.name}
                  className="w-10 h-10 rounded-2xl object-cover border border-white/15"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs sm:text-sm font-black text-white truncate">{post.author.name}</h4>
                    <span className="text-[10px] text-white/60 font-mono">{post.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[9px] font-bold text-pink-300 bg-pink-500/15 border border-pink-500/30 px-2 py-0.5 rounded-lg">
                      {post.author.role}
                    </span>
                    <span className="text-[9px] text-white/70">
                      {post.sport} • {post.city}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content Body */}
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed whitespace-pre-wrap font-normal">{post.content}</p>

              {/* Action row */}
              <div className="flex gap-6 items-center border-t border-b border-white/10 py-2.5 text-xs text-white/70">
                <button
                  id={`btn-like-post-${post.id}`}
                  onClick={() => onLikePost(post.id)}
                  className={`flex items-center gap-1.5 active:scale-90 transition-all font-bold cursor-pointer ${
                    post.likedByMe ? 'text-pink-400' : 'hover:text-white'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${post.likedByMe ? 'fill-pink-400 text-pink-400' : ''}`} />
                  <span>{post.likes} Likes</span>
                </button>
                <div className="flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-pink-300" />
                  <span>{post.comments.length} Comments</span>
                </div>
                <button
                  id={`btn-share-post-${post.id}`}
                  onClick={() => alert('Dynamic deep link generated! Copied post deep-link to clipboard.')}
                  className="flex items-center gap-1.5 hover:text-white ml-auto cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>

              {/* Comments Section */}
              {post.comments.length > 0 && (
                <div className="space-y-3 pl-3 border-l-2 border-pink-500/40 bg-black/25 p-2.5 rounded-xl">
                  {post.comments.map((comment) => (
                    <div key={comment.id} className="text-[11px] leading-snug">
                      <div className="flex justify-between items-center text-[10px] text-white/60 mb-0.5">
                        <span className="font-bold text-white/90">{comment.author}</span>
                        <span>{comment.time}</span>
                      </div>
                      <p className="text-white/80 leading-normal">{comment.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Custom Inline Comment Composer Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  id={`comment-input-${post.id}`}
                  placeholder="Post an encouraging reply..."
                  value={commentInputs[post.id] || ''}
                  onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                  className="flex-1 h-9 px-3 bg-[#080D18] rounded-xl border border-white/15 text-xs text-white focus:outline-none focus:border-pink-400 placeholder-white/40"
                />
                <button
                  id={`btn-comment-submit-${post.id}`}
                  onClick={() => handleSendComment(post.id)}
                  className="h-9 w-9 bg-gradient-to-r from-pink-600 via-rose-600 to-pink-800 text-white rounded-xl flex items-center justify-center hover:brightness-110 transition-all active:scale-95 shrink-0 cursor-pointer shadow-md shadow-pink-500/20"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))
          )}
        </div>
      )}

    </div>
  );
}
