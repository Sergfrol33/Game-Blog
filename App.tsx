
import React, { useState, useEffect } from 'react';
import { Page, BlogPost } from './types';
import { MOCK_POSTS } from './data/mockPosts';
import Home from './components/Home';
import Article from './components/Article';
import AIScout from './components/AIScout';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  // Handle back/forward navigation manually via hash if needed
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/post/')) {
        const id = hash.replace('#/post/', '');
        setSelectedPostId(id);
        setCurrentPage('post');
      } else if (hash === '#/ai-scout') {
        setCurrentPage('ai-scout');
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: Page, id?: string) => {
    if (page === 'post' && id) {
      window.location.hash = `#/post/${id}`;
    } else if (page === 'ai-scout') {
      window.location.hash = `#/ai-scout`;
    } else {
      window.location.hash = `#/`;
    }
  };

  const selectedPost = MOCK_POSTS.find(p => p.id === selectedPostId);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => navigateTo('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center font-orbitron text-xl font-bold italic group-hover:scale-110 transition-transform">
              L
            </div>
            <span className="font-orbitron text-2xl font-bold tracking-tighter hidden sm:block">
              LEVEL<span className="text-cyan-400 text-3xl font-black italic">UP</span>
            </span>
          </div>

          <div className="flex items-center gap-6 font-semibold text-slate-400">
            <button 
              onClick={() => navigateTo('home')}
              className={`hover:text-cyan-400 transition-colors ${currentPage === 'home' ? 'text-cyan-400' : ''}`}
            >
              Feed
            </button>
            <button 
              onClick={() => navigateTo('ai-scout')}
              className={`flex items-center gap-1 hover:text-purple-400 transition-colors ${currentPage === 'ai-scout' ? 'text-purple-400' : ''}`}
            >
              <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded text-xs border border-purple-500/30">AI</span>
              Scout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {currentPage === 'home' && <Home onPostClick={(id) => navigateTo('post', id)} />}
        {currentPage === 'post' && selectedPost && <Article post={selectedPost} />}
        {currentPage === 'ai-scout' && <AIScout />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="font-orbitron text-xl font-bold mb-4">LEVELUP</div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your daily dose of gaming news, reviews, and insights. Powered by humans and enhanced by intelligence.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-slate-500">Categories</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li className="hover:text-cyan-400 cursor-pointer">Reviews</li>
              <li className="hover:text-cyan-400 cursor-pointer">Hardware</li>
              <li className="hover:text-cyan-400 cursor-pointer">Esports</li>
              <li className="hover:text-cyan-400 cursor-pointer">Indie Spotlights</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-slate-500">Stay Updated</h4>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-cyan-500 flex-grow"
              />
              <button className="bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-900 text-center text-slate-600 text-xs">
          &copy; 2024 LevelUp Blog. All rights reserved. Built with Gemini.
        </div>
      </footer>
    </div>
  );
};

export default App;
