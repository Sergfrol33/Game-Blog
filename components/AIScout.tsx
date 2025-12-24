
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { AIScoutResult } from '../types';

const AIScout: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIScoutResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await geminiService.scoutGame(query);
      setResult(data);
    } catch (err) {
      setError('Failed to scout game intel. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-bold uppercase tracking-widest mb-4">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
          AI Scouting Tool
        </div>
        <h1 className="text-4xl md:text-6xl font-black mb-6 italic font-orbitron">
          SCOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">YOUR GAME</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Get real-time intelligence, current status, and community sentiment for any game title. Powered by live search grounding.
        </p>
      </div>

      <form onSubmit={handleSearch} className="mb-12 relative group">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter game title (e.g., Grand Theft Auto VI, Elden Ring DLC...)"
          className="w-full bg-slate-900 border-2 border-slate-800 rounded-2xl px-8 py-5 text-xl font-medium focus:outline-none focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/10 transition-all placeholder:text-slate-600"
        />
        <button 
          disabled={loading}
          type="submit"
          className="absolute right-3 top-3 bottom-3 px-8 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl font-bold uppercase tracking-wider hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none"
        >
          {loading ? 'Analyzing...' : 'Scout'}
        </button>
      </form>

      {loading && (
        <div className="py-20 text-center space-y-4">
          <div className="w-16 h-16 border-4 border-slate-800 border-t-purple-500 rounded-full animate-spin mx-auto"></div>
          <div className="text-slate-500 font-bold uppercase tracking-widest text-sm animate-pulse">
            Retrieving Live Intelligence...
          </div>
        </div>
      )}

      {error && (
        <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-center mb-12">
          {error}
        </div>
      )}

      {result && !loading && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="prose prose-invert max-w-none text-slate-300 mb-12">
            {/* Extremely simple markdown-to-JSX hack for a clean UI */}
            {result.content.split('\n').map((line, i) => {
              if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-bold text-white mb-6">{line.replace('# ', '')}</h1>;
              if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold text-white mt-10 mb-4">{line.replace('## ', '')}</h2>;
              if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold text-purple-400 mt-8 mb-4">{line.replace('### ', '')}</h3>;
              if (line.startsWith('* ') || line.startsWith('- ')) return <li key={i} className="ml-4 mb-2">{line.replace(/^[*|-]\s/, '')}</li>;
              if (line.trim() === '') return <br key={i} />;
              return <p key={i} className="mb-4 leading-relaxed">{line}</p>;
            })}
          </div>

          {result.sources.length > 0 && (
            <div className="pt-8 border-t border-slate-800">
              <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-4 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.828a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
                Grounding Sources
              </h4>
              <div className="flex flex-wrap gap-3">
                {result.sources.map((source, idx) => (
                  <a 
                    key={idx} 
                    href={source.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all flex items-center gap-2"
                  >
                    <span className="truncate max-w-[200px]">{source.title}</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Suggestion Chips */}
      {!result && !loading && (
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <span className="text-xs text-slate-500 font-bold uppercase py-2">Try:</span>
          {['Cyberpunk 2077 Orion', 'GTA 6 release date', 'PS5 Pro specs', 'Black Myth Wukong updates'].map(suggestion => (
            <button 
              key={suggestion}
              onClick={() => setQuery(suggestion)}
              className="px-4 py-2 bg-slate-900/50 hover:bg-slate-900 border border-slate-800 rounded-full text-xs text-slate-400 hover:text-purple-400 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AIScout;
