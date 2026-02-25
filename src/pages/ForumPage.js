import React, { useState } from 'react';
import initialPosts from '../data/forumPosts';
import '../styles/components.css';

const forumStyles = `
.forum-post { background: var(--card-bg); border: 1px solid var(--border); border-radius: 6px; padding: 24px; margin-bottom: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.05); }
.post-header { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 14px; }
.post-avatar { width: 44px; height: 44px; border-radius: 50%; background: var(--blue); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 700; font-size: 1rem; flex-shrink: 0; }
.post-meta-name { font-weight: 600; font-size: 0.95rem; color: var(--ink); }
.post-meta-sub { font-size: 0.78rem; color: var(--muted); margin-top: 2px; }
.post-content { font-size: 0.92rem; color: var(--ink); line-height: 1.7; margin-bottom: 14px; }
.post-actions { display: flex; gap: 16px; }
.post-action { font-size: 0.82rem; color: var(--muted); cursor: pointer; display: flex; align-items: center; gap: 5px; background: none; border: none; font-family: 'DM Sans', sans-serif; transition: color 0.15s; }
.post-action:hover { color: var(--blue); }
.post-action.liked { color: var(--red); }
`;

export default function ForumPage({ showToast }) {
  const [posts, setPosts] = useState(initialPosts);
  const [newPost, setNewPost] = useState('');

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked } : p
      )
    );
  };

  const submit = () => {
    if (!newPost.trim()) return;
    setPosts((prev) => [
      {
        id: Date.now(),
        author: 'You',
        role: 'Citizen',
        avatar: 'Y',
        time: 'Just now',
        content: newPost,
        likes: 0,
        comments: 0,
        liked: false,
        tag: 'General',
      },
      ...prev,
    ]);
    setNewPost('');
    showToast('Post published to the forum!');
  };

  return (
    <div className="page">
      <style>{forumStyles}</style>
      <div className="breadcrumb">
        <span>Home</span><span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-cur">Forum</span>
      </div>
      <div className="page-title">Citizen Forum</div>
      <div className="page-subtitle">Discuss local issues, get updates from politicians, and participate in civic life</div>

      <div className="card" style={{ marginBottom: 28 }}>
        <div className="form-label">Share something with your community</div>
        <textarea
          className="form-textarea"
          style={{ marginBottom: 14 }}
          placeholder="Ask a question, report an issue, or share an update..."
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />
        <button className="btn-submit" onClick={submit}>Publish Post</button>
      </div>

      <div className="tabs">
        {['Latest', 'Popular', 'Official Updates', 'My Posts'].map((t) => (
          <button key={t} className={`tab${t === 'Latest' ? ' active' : ''}`}>{t}</button>
        ))}
      </div>

      {posts.map((p) => (
        <div
          className="forum-post"
          key={p.id}
          style={p.isPolitician ? { borderLeft: '4px solid var(--gold)' } : {}}
        >
          <div className="post-header">
            <div className="post-avatar" style={{ background: p.isPolitician ? 'var(--gold)' : 'var(--blue)' }}>
              {p.avatar}
            </div>
            <div>
              <div className="post-meta-name">
                {p.author}
                {p.isPolitician && <span className="card-tag tag-orange" style={{ marginLeft: 6 }}>Official</span>}
              </div>
              <div className="post-meta-sub">{p.role} · {p.time}</div>
            </div>
            <span className="card-tag tag-blue" style={{ marginLeft: 'auto' }}>{p.tag}</span>
          </div>
          <div className="post-content">{p.content}</div>
          <div className="post-actions">
            <button className={`post-action${p.liked ? ' liked' : ''}`} onClick={() => toggleLike(p.id)}>❤ {p.likes}</button>
            <button className="post-action">💬 {p.comments} Comments</button>
            <button className="post-action">🔗 Share</button>
            <button className="post-action">⚑ Report</button>
          </div>
        </div>
      ))}
    </div>
  );
}
