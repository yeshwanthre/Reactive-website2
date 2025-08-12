'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import PostCard from './PostCard';

export default function HeroSection() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Sarah Johnson",
      avatar: "https://readdy.ai/api/search-image?query=young%20female%20student%20smiling%20portrait%20professional%20headshot%20clean%20background%20university%20setting&width=100&height=100&seq=avatar1&orientation=squarish",
      content: "Just finished my computer science project...",
      timestamp: "2 hours ago",
      likes: 24,
      comments: 8,
      category: "Computer Science"
    },
    {
      id: 2,
      author: "Mike Chen",
      avatar: "https://readdy.ai/api/search-image?query=young%20male%20student%20asian%20smiling%20portrait%20professional%20headshot%20clean%20background%20university%20setting&width=100&height=100&seq=avatar2&orientation=squarish",
      content: "Study group forming for Advanced Calculus...",
      timestamp: "4 hours ago",
      likes: 18,
      comments: 12,
      category: "Mathematics"
    },
    {
      id: 3,
      author: "Emma Rodriguez",
      avatar: "https://readdy.ai/api/search-image?query=young%20female%20student%20hispanic%20smiling%20portrait%20professional%20headshot%20clean%20background%20university%20setting&width=100&height=100&seq=avatar3&orientation=squarish",
      content: "Found an amazing research opportunity...",
      timestamp: "6 hours ago",
      likes: 31,
      comments: 15,
      category: "Biology"
    }
  ]);

  const [newPost, setNewPost] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('General');
  const [isPosting, setIsPosting] = useState(false);
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  const categories = ['General', 'Computer Science', 'Mathematics', 'Biology', 'Physics', 'Chemistry', 'Literature', 'History'];

  useEffect(() => {
    const tl = gsap.timeline();
    tl.from(titleRef.current, {
      y: 50, opacity: 0, duration: 1, ease: "power3.out"
    })
    .from(subtitleRef.current, {
      y: 30, opacity: 0, duration: 0.8, ease: "power3.out"
    }, "-=0.5")
    .from(".post-form", {
      y: 30, opacity: 0, duration: 0.8, ease: "power3.out"
    }, "-=0.4")
    .from(".post-card", {
      y: 50, opacity: 0, duration: 0.6, stagger: 0.2, ease: "power3.out"
    }, "-=0.3");
  }, []);

  const handleSubmitPost = () => {
    if (!newPost.trim()) return;
    setIsPosting(true);

    setTimeout(() => {
      const post = {
        id: posts.length + 1,
        author: "You",
        avatar: "https://readdy.ai/api/search-image?query=young%20student%20smiling%20portrait%20professional%20headshot%20clean%20background%20university%20setting&width=100&height=100&seq=currentuser&orientation=squarish",
        content: newPost,
        timestamp: "Just now",
        likes: 0,
        comments: 0,
        category: selectedCategory
      };

      setPosts([post, ...posts]);
      setNewPost('');
      setIsPosting(false);

      gsap.from(".post-card:first-child", {
        y: -50,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.7)"
      });
    }, 1000);
  };

  return (
    <div ref={heroRef} className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-8">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 ref={titleRef} className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Share Your
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Academic Journey</span>
          </h1>
          <p ref={subtitleRef} className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Connect with fellow students, share knowledge...
          </p>
        </div>

        <div className="post-form max-w-2xl mx-auto mb-12">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-start space-x-4">
              <img 
                src="https://readdy.ai/api/search-image?query=young%20student%20smiling..."
                alt="Your avatar"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <textarea
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  placeholder="What's on your mind?"
                  className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
                  rows={4}
                  maxLength={500}
                />
                <div className="flex items-center justify-between mt-4">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm pr-8"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <button
                    onClick={handleSubmitPost}
                    disabled={!newPost.trim() || isPosting}
                    className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isPosting ? 'Posting...' : 'Share Post'}
                  </button>
                </div>
                <div className="text-right text-xs text-gray-400 mt-2">
                  {newPost.length}/500 characters
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="post-card">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
