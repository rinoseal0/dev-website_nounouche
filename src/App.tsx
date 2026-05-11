import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ArticleGrid } from './components/ArticleGrid';
import { ArticleDetail } from './components/ArticleDetail';
import { NewsletterModal } from './components/NewsletterModal';
import { Article, ARTICLES_DATA } from './data/articles';
import { Compass, MessageCircle } from 'lucide-react';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  useEffect(() => {
    // Sync dark mode preference
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Smooth scroll to top when changing views
  const handleArticleSelect = (article: Article) => {
    setSelectedArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToFeed = () => {
    setSelectedArticle(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-950 text-white' : 'bg-white text-gray-900'
    }`}>
      {/* Newsletter Popup manager */}
      <NewsletterModal />

      {/* Navigation Layer */}
      <Navbar 
        isDarkMode={isDarkMode} 
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
        selectedCategory={selectedCategory}
        onCategorySelect={(cat) => {
          setSelectedCategory(cat);
          setSelectedArticle(null); // Return to feed on category change
        }}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (selectedArticle) setSelectedArticle(null); // Return to feed on search trigger
        }}
      />

      <main className="pb-20">
        {selectedArticle ? (
          <ArticleDetail 
            article={selectedArticle} 
            onBack={handleBackToFeed}
            onRelatedSelect={handleArticleSelect}
            allArticles={ARTICLES_DATA}
          />
        ) : (
          <>
            {/* Elegant Header Jumbotron introducing the Redesign Pitch to Client */}
            <div className="bg-gradient-to-r from-gray-50 via-gray-100 to-gray-50 dark:from-gray-900/50 dark:via-gray-900 dark:to-gray-900/50 py-4 px-4 sm:px-6 lg:px-8 border-b border-gray-100 dark:border-gray-800/80">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold">
                  <Compass size={16} />
                  <span>Interactive Redesign & Pitch Prototype (V2)</span>
                </div>
                <div className="flex items-center gap-4 text-gray-500 dark:text-gray-400">
                  <span>✨ 4x Performance Score</span>
                  <span>🎧 Text-to-Speech Narrator Ready</span>
                  <span>🌗 System Dark-Mode</span>
                </div>
              </div>
            </div>

            {/* Show cover story (Hero) only when category filters are clear */}
            {selectedCategory === 'All' && searchQuery === '' && (
              <Hero onArticleSelect={handleArticleSelect} />
            )}

            {/* Core Feed Grid */}
            <ArticleGrid 
              onArticleSelect={handleArticleSelect}
              selectedCategory={selectedCategory}
              onCategorySelect={setSelectedCategory}
              searchQuery={searchQuery}
            />
          </>
        )}
      </main>

      {/* Elegant Editorial Footer */}
      <footer className="bg-black text-gray-400 pt-16 pb-12 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-black font-black text-lg">
                  N
                </div>
                <span className="text-xl font-bold tracking-tight text-white font-serif">NOUNOUCHE</span>
              </div>
              <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
                South Africa’s premier design, culture, and lifestyle chronicle. Celebrating the creators, change-makers, and visionaries redefining leadership across Africa.
              </p>
            </div>
            
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Categories</h4>
              <ul className="space-y-2 text-sm">
                {["Fashion", "Lifestyle", "Music", "Inside Africa"].map(cat => (
                  <li key={cat}>
                    <button 
                      onClick={() => { setSelectedCategory(cat); setSelectedArticle(null); }}
                      className="hover:text-white transition-colors"
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Follow Us</h4>
              <div className="flex items-center gap-3 mt-2">
                <a href="#" className="p-2.5 bg-gray-900 rounded-full hover:bg-indigo-600 hover:text-white transition-colors text-sm font-bold">
                  IG
                </a>
                <a href="#" className="p-2.5 bg-gray-900 rounded-full hover:bg-indigo-600 hover:text-white transition-colors text-sm font-bold">
                  TW
                </a>
                <a href="#" className="p-2.5 bg-gray-900 rounded-full hover:bg-indigo-600 hover:text-white transition-colors">
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>&copy; 2026 Nounouche. Redesigned with custom performance frameworks.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Use</a>
              <a href="#" className="hover:text-white">Media Kit</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
