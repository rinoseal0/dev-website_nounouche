import { useState } from 'react';
import { Article } from '../data/articles';
import { ArrowLeft, Calendar, Clock, Bookmark, BookmarkCheck, Check, Copy } from 'lucide-react';
import { AudioNarrator } from './AudioNarrator';
import { EditorialAd } from './EditorialAd';

interface ArticleDetailProps {
  article: Article;
  onBack: () => void;
  onRelatedSelect: (article: Article) => void;
  allArticles: Article[];
}

export const ArticleDetail = ({ article, onBack, onRelatedSelect, allArticles }: ArticleDetailProps) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');

  const relatedArticles = allArticles
    .filter(art => art.id !== article.id && (art.category === article.category || art.tags.some(t => article.tags.includes(t))))
    .slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Navigation & Action Bar */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100 dark:border-gray-800">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Feed</span>
        </button>

        <div className="flex items-center gap-3">
          {/* Font Size Changer for accessibility */}
          <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-800/50 p-1 rounded-lg">
            {(['sm', 'base', 'lg'] as const).map(sz => (
              <button
                key={sz}
                onClick={() => setFontSize(sz)}
                className={`px-2.5 py-1 text-xs font-bold rounded ${
                  fontSize === sz 
                    ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' 
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                }`}
              >
                {sz.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className="p-2.5 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 hover:text-black dark:hover:text-white transition-all"
            title="Bookmark Article"
          >
            {isBookmarked ? <BookmarkCheck size={18} className="text-indigo-500 fill-current" /> : <Bookmark size={18} />}
          </button>

          <button
            onClick={handleCopyLink}
            className="p-2.5 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 hover:text-black dark:hover:text-white transition-all flex items-center gap-1.5 text-xs font-semibold"
            title="Copy Article Link"
          >
            {isCopied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
            <span className="hidden sm:inline">{isCopied ? 'Copied' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Hero Header */}
      <article>
        <header className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-3 py-1.5 rounded-full">
            {article.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif text-gray-900 dark:text-white mt-6 leading-tight">
            {article.title}
          </h1>
          
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 border-y border-gray-100 dark:border-gray-800/60 py-4">
            <div className="flex items-center gap-3">
              <img src={article.author.avatar} alt={article.author.name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="font-bold text-gray-900 dark:text-white text-sm">{article.author.name}</p>
                <p className="text-xs text-gray-400">{article.author.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 ml-auto">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} />
                <span>{article.publishDate}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={14} />
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Feature Image with Parallax look */}
        <div className="w-full aspect-[16/9] rounded-3xl overflow-hidden bg-gray-100 dark:bg-gray-800 mb-8 shadow-md">
          <img 
            src={article.image} 
            alt={article.title} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Dynamic Speech Narrator Component */}
        <AudioNarrator title={article.title} contentText={article.content || article.excerpt} />

        {/* Content Body */}
        <div 
          className={`prose prose-indigo dark:prose-invert max-w-none mb-12 font-serif leading-relaxed text-gray-800 dark:text-gray-200 ${
            fontSize === 'sm' ? 'text-sm' : fontSize === 'lg' ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
          }`}
          dangerouslySetInnerHTML={{ __html: article.content || `<p>${article.excerpt}</p>` }}
        />

        {/* Article tags */}
        <div className="flex flex-wrap gap-2 mb-12">
          {article.tags?.map(tag => (
            <span key={tag} className="text-xs font-semibold px-3 py-1.5 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-lg">
              #{tag}
            </span>
          ))}
        </div>

        {/* Elegant inline Sponsor slot */}
        <EditorialAd />

        {/* Related Articles section - Solving Content Discovery gap */}
        {relatedArticles.length > 0 && (
          <div className="border-t border-gray-100 dark:border-gray-800 pt-12 mt-12">
            <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-6">Related Stories</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedArticles.map(art => (
                <div 
                  key={art.id} 
                  onClick={() => onRelatedSelect(art)}
                  className="group cursor-pointer flex flex-col gap-3"
                >
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <img 
                      src={art.image} 
                      alt={art.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500">{art.category}</span>
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white group-hover:text-indigo-500 transition-colors mt-1 line-clamp-2">
                      {art.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
};
