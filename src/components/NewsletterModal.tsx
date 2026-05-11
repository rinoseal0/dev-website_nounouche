import { useState, useEffect } from 'react';
import { Mail, Sparkles, X, CheckCircle } from 'lucide-react';

export const NewsletterModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // Show newsletter popup after 5 seconds of idle time
    const timer = setTimeout(() => {
      const hasSubscribed = localStorage.getItem('nounouche_subscribed');
      if (!hasSubscribed) {
        setIsOpen(true);
      }
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitted(true);
    localStorage.setItem('nounouche_subscribed', 'true');
    setTimeout(() => {
      setIsOpen(false);
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-2xl overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-3xl -z-10" />
        
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black dark:hover:text-white rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <X size={20} />
        </button>

        {!isSubmitted ? (
          <div className="text-center">
            <div className="mx-auto w-12 h-12 bg-indigo-100 dark:bg-indigo-950/50 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6">
              <Mail size={24} />
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-indigo-500">Nounouche Privé</span>
            <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mt-2">Join the inner circle of African Culture</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 leading-relaxed">
              Get weekly cover stories, VIP access to local design launches, exclusive interviews, and curated playlists sent straight to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-3">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 bg-black dark:bg-white text-white dark:text-black font-semibold rounded-xl hover:opacity-95 transition-opacity text-sm flex items-center justify-center gap-2"
              >
                <span>Subscribe Now</span>
                <Sparkles size={14} className="text-yellow-400" />
              </button>
            </form>
            <p className="text-[10px] text-gray-400 mt-4">We respect your privacy. Unsubscribe at any time.</p>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-950/30 rounded-full flex items-center justify-center text-green-500 mb-6">
              <CheckCircle size={32} />
            </div>
            <h3 className="text-2xl font-bold font-serif text-gray-900 dark:text-white">You're on the list!</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Welcome to the Nounouche community. Check your inbox soon for something special.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
