import { Article } from '../data/articles';
import { Clock, ArrowUpRight } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  onSelect: (article: Article) => void;
}

export const ArticleCard = ({ article, onSelect }: ArticleCardProps) => {
  return (
    <div 
      onClick={() => onSelect(article)}
      className="group cursor-pointer flex flex-col justify-between h-full bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden p-4 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div>
        {/* Cover Image with subtle scale */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img 
            src={article.image} 
            alt={article.title} 
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Subtle overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm flex items-center justify-center text-black dark:text-white opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-lg">
            <ArrowUpRight size={18} />
          </button>
        </div>

        {/* Article Metadata */}
        <div className="mt-5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-500 bg-indigo-500/10 px-2.5 py-1 rounded-full">
              {article.category}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-gray-400">
              <Clock size={12} />
              <span>{article.readTime}</span>
            </div>
          </div>

          <h3 className="text-lg font-bold font-serif mt-3 text-gray-900 dark:text-white leading-snug group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </div>

      {/* Author details */}
      <div className="mt-6 pt-4 border-t border-gray-50 dark:border-gray-800/60 flex items-center gap-2.5">
        <img 
          src={article.author.avatar} 
          alt={article.author.name} 
          className="w-7 h-7 rounded-full object-cover border border-gray-100 dark:border-gray-800"
        />
        <div>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">{article.author.name}</p>
          <p className="text-[10px] text-gray-400">{article.publishDate}</p>
        </div>
      </div>
    </div>
  );
};
