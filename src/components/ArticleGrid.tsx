import { useState } from 'react';
import { ARTICLES_DATA, Article } from '../data/articles';
import { ArticleCard } from './ArticleCard';
import { Sparkles, ArrowRight } from 'lucide-react';

interface ArticleGridProps {
  onArticleSelect: (article: Article) => void;
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
  searchQuery: string;
}

export const ArticleGrid = ({ onArticleSelect, selectedCategory, onCategorySelect, searchQuery }: ArticleGridProps) => {
  const [visibleCount, setVisibleCount] = useState(6);

  const categories = ["All", "Fashion", "Lifestyle", "Music", "Inside Africa", "Design", "Fitness"];

  // Filter articles based on Category AND Search Query (solving archival navigation & discovery gap)
  const filteredArticles = ARTICLES_DATA.filter(art => {
    const matchesCategory = selectedCategory === "All" || art.category === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const displayedArticles = filteredArticles.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 3);
  };

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Category Pills with High-Quality Visual Indicators */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-gray-100 dark:border-gray-800/60 pb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                onCategorySelect(cat);
                setVisibleCount(6);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-black text-white dark:bg-white dark:text-black shadow-lg shadow-black/5 dark:shadow-white/5'
                  : 'bg-gray-50 dark:bg-gray-800/50 text-gray-500 hover:text-black dark:hover:text-white border border-gray-100 dark:border-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-indigo-500 dark:text-indigo-400">
          <Sparkles size={14} className="animate-spin" style={{ animationDuration: '3s' }} />
          <span>Curating {filteredArticles.length} cultural features</span>
        </div>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-gray-800/20 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800">
          <p className="text-gray-500 dark:text-gray-400 font-medium">No stories found matching your preferences.</p>
          <button 
            onClick={() => { onCategorySelect("All"); setVisibleCount(6); }}
            className="mt-4 px-5 py-2 bg-black dark:bg-white text-white dark:text-black font-semibold rounded-xl text-xs transition-colors"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedArticles.map((art) => (
              <ArticleCard key={art.id} article={art} onSelect={onArticleSelect} />
            ))}
          </div>

          {/* Interactive Load More Button (Addressing Content Discovery & Pagination Gap) */}
          {visibleCount < filteredArticles.length && (
            <div className="mt-16 text-center">
              <button 
                onClick={handleLoadMore}
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gray-950 text-white dark:bg-white dark:text-black rounded-2xl font-bold hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 transform hover:-translate-y-0.5 text-sm"
              >
                <span>Discover More Stories</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};
