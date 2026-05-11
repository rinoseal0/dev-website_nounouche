import { ARTICLES_DATA, Article } from '../data/articles';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

interface HeroProps {
  onArticleSelect: (article: Article) => void;
}

export const Hero = ({ onArticleSelect }: HeroProps) => {
  const coverStory = ARTICLES_DATA.find(art => art.isCoverStory) || ARTICLES_DATA[0];

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div 
        onClick={() => onArticleSelect(coverStory)}
        className="relative min-h-[550px] md:min-h-[620px] rounded-3xl overflow-hidden bg-gray-900 flex items-end cursor-pointer group shadow-2xl transition-all duration-500 hover:shadow-indigo-500/10 border border-gray-100 dark:border-gray-800"
      >
        {/* Lazy Loading Background with Premium Zoom effect */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out scale-100 group-hover:scale-105"
          style={{ backgroundImage: `url(${coverStory.image})` }}
        />
        {/* Sleek, professional vignette gradient mapping */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <div className="relative p-6 sm:p-10 md:p-16 max-w-4xl text-white z-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-bold uppercase tracking-widest bg-indigo-600/90 text-white px-3.5 py-1.5 rounded-full shadow-lg backdrop-blur-sm">
              {coverStory.category}
            </span>
            <span className="text-xs font-bold uppercase tracking-widest bg-white/10 text-white px-3.5 py-1.5 rounded-full backdrop-blur-sm border border-white/20">
              Cover Story
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-serif leading-[1.1] tracking-tight group-hover:text-indigo-200 transition-colors">
            {coverStory.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-gray-200 line-clamp-3 leading-relaxed max-w-3xl">
            {coverStory.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-gray-300 border-t border-white/10 pt-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/20 overflow-hidden border border-white/20">
                <img 
                  src={coverStory.author.avatar} 
                  alt={coverStory.author.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-semibold text-white">{coverStory.author.name}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Calendar size={14} className="opacity-80" />
              <span>{coverStory.publishDate}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Clock size={14} className="opacity-80" />
              <span>{coverStory.readTime}</span>
            </div>

            <div className="ml-auto hidden sm:flex items-center gap-1 text-indigo-400 font-bold group-hover:translate-x-1.5 transition-transform">
              <span>Read Full Story</span>
              <ArrowRight size={14} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
