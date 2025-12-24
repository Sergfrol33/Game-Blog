
import React from 'react';
import { MOCK_POSTS } from '../data/mockPosts';

interface HomeProps {
  onPostClick: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ onPostClick }) => {
  const featuredPost = MOCK_POSTS[0];
  const recentPosts = MOCK_POSTS.slice(1);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Hero Section */}
      <section className="mb-16">
        <div 
          className="relative h-[500px] rounded-2xl overflow-hidden group cursor-pointer border border-slate-800"
          onClick={() => onPostClick(featuredPost.id)}
        >
          <img 
            src={featuredPost.image} 
            alt={featuredPost.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 md:p-12 max-w-2xl">
            <span className="inline-block px-3 py-1 bg-cyan-600 text-xs font-bold uppercase rounded mb-4">
              {featuredPost.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight group-hover:text-cyan-400 transition-colors">
              {featuredPost.title}
            </h1>
            <p className="text-slate-300 text-lg line-clamp-2 mb-6">
              {featuredPost.excerpt}
            </p>
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <span className="font-bold text-slate-200">{featuredPost.author}</span>
              <span>•</span>
              <span>{featuredPost.date}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section>
        <h2 className="text-2xl font-black mb-8 border-l-4 border-purple-500 pl-4 uppercase tracking-wider">
          Recent Intel
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentPosts.map((post) => (
            <div 
              key={post.id} 
              className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-slate-700 transition-all cursor-pointer group flex flex-col"
              onClick={() => onPostClick(post.id)}
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 px-2 py-1 bg-slate-950/80 backdrop-blur rounded text-[10px] font-bold uppercase border border-slate-700">
                  {post.category}
                </div>
              </div>
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-slate-400 text-sm line-clamp-3 mb-4">
                  {post.excerpt}
                </p>
              </div>
              <div className="px-6 pb-6 mt-auto flex items-center justify-between text-xs text-slate-500">
                <span className="font-bold text-slate-300">{post.author}</span>
                <span>{post.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
