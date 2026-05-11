import { Sparkles, ExternalLink } from 'lucide-react';

export const EditorialAd = ({ type = 'horizontal' }: { type?: 'horizontal' | 'sidebar' }) => {
  if (type === 'sidebar') {
    return (
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-black p-6 rounded-2xl text-white shadow-xl relative overflow-hidden border border-indigo-500/20 group">
        <div className="absolute top-2 right-2 px-2 py-0.5 bg-white/10 rounded text-[10px] uppercase font-bold tracking-widest text-indigo-300">
          Sponsored
        </div>
        <div className="relative z-10">
          <Sparkles className="text-yellow-400 mb-4 animate-bounce" size={24} />
          <h4 className="text-xl font-bold font-serif leading-tight">Elevate Your Presence with Nounouche Studio</h4>
          <p className="text-xs text-gray-300 mt-2 leading-relaxed">
            Partner with South Africa's premier lifestyle publication. Custom branded content, immersive digital cover features, and high-CTR programmatic integrations.
          </p>
          <button className="mt-6 w-full py-2.5 px-4 bg-white text-black font-semibold rounded-lg hover:bg-yellow-400 hover:text-black transition-all duration-300 flex items-center justify-center gap-2 text-sm shadow-md">
            <span>Become a Partner</span>
            <ExternalLink size={14} />
          </button>
        </div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
      </div>
    );
  }

  return (
    <div className="my-12 p-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="bg-white dark:bg-gray-950 p-6 rounded-[14px] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-pink-500 to-indigo-500 flex items-center justify-center text-white font-bold text-xl">
            N
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-500 bg-indigo-500/10 px-2.5 py-1 rounded-full">
              Partner Feature
            </span>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mt-1">LIV Golf & Luxury Lifestyle: A New Era</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Explore how high-profile tournaments are redefining leisure, hospitality, and networking across Africa.</p>
          </div>
        </div>
        <button className="whitespace-nowrap px-6 py-3 bg-gray-900 text-white dark:bg-white dark:text-black rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 text-sm">
          <span>Read Feature</span>
          <ExternalLink size={14} />
        </button>
      </div>
    </div>
  );
};
