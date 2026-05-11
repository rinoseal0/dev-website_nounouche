import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Search, Sparkles } from 'lucide-react';

interface NavbarProps {
  toggleDarkMode: () => void;
  isDarkMode: boolean;
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Navbar = ({ 
  toggleDarkMode, 
  isDarkMode, 
  selectedCategory, 
  onCategorySelect,
  searchQuery,
  onSearchChange
}: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ["Fashion", "Lifestyle", "Music", "Inside Africa"];

  return (
    <nav className={`sticky top-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/80 dark:bg-gray-950/80 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800' 
        : 'bg-white dark:bg-gray-950 border-b border-gray-50 dark:border-gray-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo Brand Frame */}
          <div 
            onClick={() => { onCategorySelect("All"); onSearchChange(""); }}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="relative w-10 h-10 bg-black dark:bg-white rounded-xl flex items-center justify-center text-white dark:text-black font-extrabold text-xl group-hover:scale-105 transition-transform">
              N
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-indigo-500 rounded-full animate-ping" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tight text-gray-900 dark:text-white font-serif">
                NOUNOUCHE
              </span>
              <p className="text-[9px] font-bold tracking-widest text-indigo-500 uppercase leading-none -mt-1 flex items-center gap-1">
                <span>Culture</span>
                <Sparkles size={8} />
                <span>Legacy</span>
              </p>
            </div>
          </div>
          
          {/* Main Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8 font-semibold text-sm">
            {navItems.map(item => (
              <button 
                key={item} 
                onClick={() => onCategorySelect(item)}
                className={`transition-colors duration-200 py-2 relative ${
                  selectedCategory === item 
                    ? 'text-indigo-600 dark:text-indigo-400' 
                    : 'text-gray-500 hover:text-black dark:hover:text-white'
                }`}
              >
                {item}
                {selectedCategory === item && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Actions & Utilities */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search toggler */}
            <div className="relative flex items-center">
              {showSearch && (
                <input
                  type="text"
                  placeholder="Search articles, trends..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="mr-2 px-3 py-1.5 rounded-lg text-xs bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-gray-900 dark:text-white w-32 sm:w-48 animate-fade-in"
                />
              )}
              <button 
                onClick={() => setShowSearch(!showSearch)}
                className="p-2 text-gray-500 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                title="Search Stories"
              >
                <Search size={20} />
              </button>
            </div>

            {/* Dark Mode Switcher */}
            <button 
              onClick={toggleDarkMode} 
              className="p-2 text-gray-500 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
              title="Toggle theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile drawer toggle */}
            <button className="lg:hidden p-2 text-gray-500" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 p-4 space-y-2 animate-slide-down">
          {navItems.map(item => (
            <button 
              key={item} 
              onClick={() => {
                onCategorySelect(item);
                setIsOpen(false);
              }}
              className={`block w-full text-left py-2 px-3 rounded-lg text-sm font-semibold ${
                selectedCategory === item 
                  ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' 
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
