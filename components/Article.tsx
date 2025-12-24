
import React, { useState } from 'react';
import { BlogPost, Comment } from '../types';

interface ArticleProps {
  post: BlogPost;
}

const Article: React.FC<ArticleProps> = ({ post }) => {
  const [comments, setComments] = useState<Comment[]>(post.comments);
  const [newComment, setNewComment] = useState('');
  const [userName, setUserName] = useState('');

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !userName.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      author: userName,
      text: newComment,
      date: 'Just now',
      avatarColor: 'bg-cyan-500',
      rank: 'New Recruit'
    };

    setComments([comment, ...comments]);
    setNewComment('');
    // Keep username for convenience
  };

  return (
    <article className="max-w-4xl mx-auto px-6 py-12">
      <header className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <span className="px-3 py-1 bg-cyan-600/20 text-cyan-400 border border-cyan-500/30 rounded text-xs font-bold uppercase">
            {post.category}
          </span>
          <span className="text-slate-500 text-sm">{post.date}</span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight font-orbitron">
          {post.title}
        </h1>
        <div className="flex items-center gap-4 pb-8 border-b border-slate-800">
          <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-xl font-bold">
            {post.author[0]}
          </div>
          <div>
            <div className="font-bold text-slate-200">{post.author}</div>
            <div className="text-slate-500 text-xs uppercase tracking-widest">Senior Editor</div>
          </div>
        </div>
      </header>

      <div className="aspect-video rounded-2xl overflow-hidden mb-12 border border-slate-800 shadow-2xl">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="prose prose-invert max-w-none text-slate-300 text-lg leading-relaxed space-y-6 mb-16">
        {post.content.split('\n').map((line, i) => {
          if (line.startsWith('## ')) {
            return <h2 key={i} className="text-3xl font-bold text-white mt-12 mb-6 font-orbitron uppercase tracking-wide">{line.replace('## ', '')}</h2>;
          }
          if (line.startsWith('### ')) {
            return <h3 key={i} className="text-xl font-bold text-cyan-400 mt-8 mb-4 border-l-2 border-cyan-500 pl-4">{line.replace('### ', '')}</h3>;
          }
          if (line.trim() === '') return <br key={i} />;
          return <p key={i}>{line}</p>;
        })}
      </div>

      <div className="mb-16">
        <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-4">Tags</h4>
        <div className="flex flex-wrap gap-2">
          {post.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-xs text-slate-400 hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-pointer">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Comments Section */}
      <section className="border-t border-slate-800 pt-16">
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-2xl font-black font-orbitron uppercase">Comm Channel</h2>
          <span className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-400">{comments.length} Signals</span>
        </div>

        {/* Comment Form */}
        <form onSubmit={handleSubmitComment} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input 
              type="text" 
              placeholder="Gamer ID" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
              required
            />
          </div>
          <textarea 
            placeholder="Transmission content..." 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 transition-colors min-h-[100px] mb-4"
            required
          ></textarea>
          <div className="flex justify-end">
            <button 
              type="submit"
              className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-sm font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-lg shadow-cyan-900/20"
            >
              Post Message
            </button>
          </div>
        </form>

        {/* Comments List */}
        <div className="space-y-8">
          {comments.map((comment) => (
            <div key={comment.id} className="group">
              <div className="flex gap-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${comment.avatarColor} flex items-center justify-center font-bold text-white shadow-lg`}>
                  {comment.author[0].toUpperCase()}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-bold text-slate-200">{comment.author}</span>
                    {comment.rank && (
                      <span className="text-[10px] uppercase font-black px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                        {comment.rank}
                      </span>
                    )}
                    <span className="text-xs text-slate-500">{comment.date}</span>
                  </div>
                  <p className="text-slate-400 leading-relaxed text-sm group-hover:text-slate-300 transition-colors">
                    {comment.text}
                  </p>
                  <div className="flex gap-4 mt-3">
                    <button className="text-[10px] uppercase font-bold text-slate-600 hover:text-cyan-400 transition-colors">Reply</button>
                    <button className="text-[10px] uppercase font-bold text-slate-600 hover:text-purple-400 transition-colors">Upvote</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
};

export default Article;
