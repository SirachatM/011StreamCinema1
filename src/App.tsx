/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Bell, 
  User, 
  Play, 
  Heart, 
  ArrowLeft, 
  Star, 
  X, 
  ChevronRight, 
  ChevronLeft,
  History,
  Settings,
  LogOut,
  Verified,
  Grid,
  List as ListIcon,
  CheckCircle,
  AlertCircle,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Movie, MOCK_MOVIES, MOCK_CAST } from './types';

// --- Components ---

interface NavbarProps {
  onNavigate: (page: string) => void;
  activePage: string;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onNavigate, 
  activePage 
}) => {
  return (
    <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-primary/20 px-6 md:px-20 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-10">
          <div 
            className="flex items-center gap-3 text-primary cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <div className="size-8">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <h1 className="text-slate-100 text-xl font-bold tracking-tight">StreamCinema</h1>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            {['Home', 'Favorites', 'Watch History'].map((item) => (
              <button
                key={item}
                onClick={() => onNavigate(item.toLowerCase().replace(' ', '-'))}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activePage === item.toLowerCase().replace(' ', '-') ? 'text-primary' : 'text-slate-300'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-surface-dark rounded-xl px-3 py-1.5 border border-primary/10">
            <Search className="text-slate-400 size-4" />
            <input 
              type="text" 
              placeholder="Search movies, actors..." 
              className="bg-transparent border-none focus:ring-0 text-sm w-48 placeholder:text-slate-500"
              onFocus={() => onNavigate('search')}
            />
          </div>
          <button className="p-2 text-slate-300 hover:text-primary transition-colors">
            <Bell className="size-5" />
          </button>
          <button 
            className="size-10 rounded-full border-2 border-primary overflow-hidden hover:scale-105 transition-transform"
            onClick={() => onNavigate('profile')}
          >
            <img 
              src="https://picsum.photos/seed/user/100" 
              alt="User" 
              className="size-full object-cover"
              referrerPolicy="no-referrer"
            />
          </button>
        </div>
      </div>
    </header>
  );
};

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative aspect-[2/3] rounded-xl overflow-hidden mb-3 border border-slate-100/10 group-hover:border-primary/50 transition-colors">
        <img 
          src={movie.posterUrl} 
          alt={movie.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button className="bg-primary/90 text-white p-3 rounded-full transform scale-90 group-hover:scale-100 transition-transform">
            <Play className="size-6 fill-current" />
          </button>
        </div>
      </div>
      <h3 className="font-bold text-slate-100 group-hover:text-primary transition-colors line-clamp-1">{movie.title}</h3>
      <div className="flex items-center justify-between mt-1">
        <p className="text-xs text-slate-400">{movie.year} • {movie.genre[0]}</p>
        <div className="flex items-center gap-1">
          <Star className="size-3 text-yellow-500 fill-current" />
          <span className="text-xs font-bold text-slate-100">{movie.rating}</span>
        </div>
      </div>
    </motion.div>
  );
};

interface ContinueWatchingCardProps {
  movie: Movie;
  onRemove: (e: React.MouseEvent) => void;
}

const ContinueWatchingCard: React.FC<ContinueWatchingCardProps> = ({ movie, onRemove }) => {
  return (
    <div className="min-w-[300px] group relative">
      <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-slate-100/10">
        <img 
          src={movie.backdropUrl} 
          alt={movie.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Play className="size-10 text-white fill-current" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-100/20">
          <div className="h-full bg-primary" style={{ width: `${movie.progress}%` }}></div>
        </div>
        <button 
          onClick={onRemove}
          className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-full text-white hover:bg-primary transition-colors opacity-0 group-hover:opacity-100"
        >
          <X className="size-4" />
        </button>
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-bold text-slate-100">{movie.title}</h4>
          <p className="text-xs text-slate-400">{movie.timeLeft}</p>
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-background-dark border-t border-primary/10 py-16 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-primary">
            <div className="size-8">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z" fill="currentColor"></path>
              </svg>
            </div>
            <span className="font-bold text-slate-100 text-xl">StreamCinema</span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            The ultimate destination for movie lovers. Stream the latest blockbusters and timeless classics anywhere, anytime.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
              <button key={i} className="p-2 rounded-full bg-surface-dark hover:bg-primary transition-colors text-slate-300 hover:text-white">
                <Icon className="size-5" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold text-slate-100 mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            {['Movies', 'TV Shows', 'Documentaries', 'Live TV'].map(link => (
              <li key={link}><button className="hover:text-primary transition-colors">{link}</button></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-100 mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            {['Help Center', 'Terms of Service', 'Privacy Policy', 'Contact Us'].map(link => (
              <li key={link}><button className="hover:text-primary transition-colors">{link}</button></li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-bold text-slate-100">Newsletter</h4>
          <p className="text-sm text-slate-400">Get the latest updates on new releases.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email" 
              className="flex-1 bg-surface-dark border border-primary/10 rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-primary outline-none"
            />
            <button className="p-2 bg-primary rounded-xl text-white hover:bg-primary/90 transition-colors">
              <Send className="size-5" />
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>© 2024 StreamCinema Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <button className="hover:text-primary">Privacy Policy</button>
          <button className="hover:text-primary">Terms of Service</button>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

const HomePage = ({ onMovieClick }: { onMovieClick: (movie: Movie) => void }) => {
  const featured = MOCK_MOVIES.find(m => m.isFeatured) || MOCK_MOVIES[0];
  const continueWatching = MOCK_MOVIES.filter(m => m.progress);
  const popular = MOCK_MOVIES.slice(4, 9);
  const recommended = MOCK_MOVIES.slice(0, 6);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-transparent to-transparent z-10"></div>
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
          src={featured.backdropUrl} 
          alt={featured.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-end px-6 md:px-20 pb-12">
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="bg-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">Trending Now</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-100 leading-none">{featured.title}</h2>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed line-clamp-3">
              {featured.description}
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => onMovieClick(featured)}
                className="flex items-center gap-3 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 transition-transform active:scale-95"
              >
                <Play className="size-6 fill-current" />
                Watch Now
              </button>
              <button className="flex items-center gap-3 bg-slate-100/10 hover:bg-slate-100/20 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold text-lg transition-transform active:scale-95 border border-slate-100/20">
                <Heart className="size-6" />
                Add to Favorites
              </button>
            </div>
          </div>
        </div>
        {/* Pagination Dots */}
        <div className="absolute bottom-12 right-20 z-20 flex gap-2">
          <div className="w-8 h-1.5 bg-primary rounded-full"></div>
          <div className="w-4 h-1.5 bg-slate-100/20 rounded-full"></div>
          <div className="w-4 h-1.5 bg-slate-100/20 rounded-full"></div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 md:px-20">
        <div className="flex flex-wrap gap-3">
          {['Year', 'Rating', 'Popularity'].map(filter => (
            <button key={filter} className="px-4 py-2 bg-surface-dark border border-primary/10 rounded-full text-sm font-medium hover:bg-primary/10 transition-colors flex items-center gap-2">
              {filter}
              <ChevronLeft className="size-4 -rotate-90" />
            </button>
          ))}
          <div className="w-px h-8 bg-primary/10 mx-2"></div>
          {['All Genres', 'Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi'].map(genre => (
            <button key={genre} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${genre === 'All Genres' ? 'bg-primary text-white' : 'bg-surface-dark hover:bg-primary/10'}`}>
              {genre}
            </button>
          ))}
        </div>
      </section>

      {/* Continue Watching */}
      <section className="px-6 md:px-20">
        <div className="flex items-center gap-3 mb-8">
          <History className="text-primary size-6" />
          <h3 className="text-2xl font-bold text-slate-100">Continue Watching</h3>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {continueWatching.map(movie => (
            <ContinueWatchingCard key={movie.id} movie={movie} onRemove={(e) => e.stopPropagation()} />
          ))}
        </div>
      </section>

      {/* Popular Movies */}
      <section className="px-6 md:px-20">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-slate-100">Popular Movies</h3>
          <button className="text-sm font-medium text-primary flex items-center gap-1 hover:underline">
            View All <ChevronRight className="size-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {popular.map(movie => (
            <MovieCard key={movie.id} movie={movie} onClick={() => onMovieClick(movie)} />
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section className="px-6 md:px-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="size-6 text-primary">
            <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L14.5 9.5H22L16 14L18.5 21.5L12 17L5.5 21.5L8 14L2 9.5H9.5L12 2Z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-slate-100">Recommended for You</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {recommended.map(movie => (
            <MovieCard key={movie.id} movie={movie} onClick={() => onMovieClick(movie)} />
          ))}
        </div>
      </section>
    </div>
  );
};

const MovieDetailPage = ({ movie, onBack }: { movie: Movie, onBack: () => void }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleAddFavorite = () => {
    setIsFavorite(!isFavorite);
    if (!isFavorite) {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="relative h-[60vh] md:h-[80vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-transparent to-transparent z-10"></div>
        <img 
          src={movie.backdropUrl} 
          alt={movie.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-8 left-6 md:left-20 z-30">
          <button onClick={onBack} className="p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-primary transition-colors">
            <ArrowLeft className="size-6" />
          </button>
        </div>
        <div className="absolute inset-0 z-20 flex flex-col justify-end px-6 md:px-20 pb-12">
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="bg-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">Featured</span>
              <span className="bg-slate-100/10 backdrop-blur-sm px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">4K Ultra HD</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-100 leading-none">{movie.title}</h2>
            <div className="flex flex-wrap items-center gap-6 text-slate-300">
              <div className="flex items-center gap-1">
                <Star className="size-5 text-primary fill-current" />
                <span className="text-xl font-bold text-slate-100">{movie.rating}</span>
                <span className="text-sm opacity-70">/ 10</span>
              </div>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
              <p className="font-medium">{movie.year}</p>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
              <p className="font-medium">{movie.genre.join(' • ')}</p>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
              <p className="font-medium">{movie.duration}</p>
            </div>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
              {movie.description}
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="flex items-center gap-3 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 transition-transform active:scale-95">
                <Play className="size-6 fill-current" />
                Watch Now
              </button>
              <button 
                onClick={handleAddFavorite}
                className={`flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg transition-all active:scale-95 border-2 ${
                  isFavorite 
                  ? 'bg-primary/20 text-primary border-primary shadow-lg shadow-primary/10' 
                  : 'bg-slate-100/10 hover:bg-slate-100/20 backdrop-blur-md text-white border-slate-100/20'
                }`}
              >
                <Heart className={`size-6 ${isFavorite ? 'fill-current' : ''}`} />
                {isFavorite ? 'Added to Favorites' : 'Add to Favorite'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="px-6 md:px-20 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* Trailer */}
          <div>
            <h3 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-primary rounded-full"></span>
              Trailer
            </h3>
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-primary/5 border border-primary/10 group cursor-pointer">
              <img 
                src={movie.backdropUrl} 
                alt="Trailer" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Play className="size-10 text-white fill-current" />
                </div>
              </div>
            </div>
          </div>

          {/* Cast */}
          <div>
            <h3 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-primary rounded-full"></span>
              Cast & Crew
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {MOCK_CAST.map(person => (
                <div key={person.id} className="flex flex-col items-center text-center gap-3 group">
                  <div className="size-24 rounded-full overflow-hidden border-2 border-primary/20 group-hover:border-primary transition-colors">
                    <img 
                      src={person.imageUrl} 
                      alt={person.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-slate-100">{person.name}</p>
                    <p className="text-sm text-slate-400">{person.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <h3 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <span className="w-8 h-1 bg-primary rounded-full"></span>
            Ratings
          </h3>
          <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
            <div className="flex items-end gap-4 mb-6">
              <p className="text-6xl font-black text-slate-100">{movie.rating}</p>
              <div className="pb-2">
                <div className="flex text-primary">
                  {[1, 2, 3, 4].map(i => <Star key={i} className="size-4 fill-current" />)}
                  <Star className="size-4" />
                </div>
                <p className="text-sm text-slate-400">12.5k reviews</p>
              </div>
            </div>
            <div className="space-y-3">
              {[70, 20, 5, 3, 2].map((percent, i) => (
                <div key={i} className="grid grid-cols-[20px_1fr_40px] items-center gap-4">
                  <p className="text-slate-100 text-sm">{5 - i}</p>
                  <div className="h-2 rounded-full bg-slate-100/10 overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${percent}%` }}></div>
                  </div>
                  <p className="text-slate-400 text-sm text-right">{percent}%</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-bold uppercase tracking-widest text-primary">Details</p>
            <div className="space-y-2">
              {[
                { label: 'Director', value: 'Christopher Nolan' },
                { label: 'Language', value: 'English, Spanish' },
                { label: 'Studio', value: 'Cosmos Pictures' }
              ].map(detail => (
                <div key={detail.label} className="flex justify-between py-2 border-b border-slate-100/10">
                  <span className="text-slate-400">{detail.label}</span>
                  <span className="text-slate-100 font-medium">{detail.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="px-6 md:px-20">
        <h3 className="text-2xl font-bold text-slate-100 mb-8 flex items-center gap-2">
          <span className="w-8 h-1 bg-primary rounded-full"></span>
          Related Movies
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {MOCK_MOVIES.slice(0, 5).map(m => (
            <MovieCard key={m.id} movie={m} onClick={() => {}} />
          ))}
        </div>
      </section>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-[60] flex items-center gap-3 bg-background-dark/90 backdrop-blur-xl border border-primary/30 px-6 py-3 rounded-full shadow-2xl"
          >
            <CheckCircle className="text-primary size-5" />
            <p className="text-slate-100 font-medium text-sm tracking-wide">เพิ่มลงในรายการโปรดเรียบร้อยแล้ว ✓</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SearchPage = ({ onMovieClick }: { onMovieClick: (movie: Movie) => void }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-20 py-10 flex flex-col lg:flex-row gap-12">
      {/* Sidebar Filters */}
      <aside className="w-full lg:w-64 space-y-10">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Sort By</h4>
          <select className="w-full bg-surface-dark border border-primary/10 rounded-xl px-4 py-2.5 text-sm focus:ring-1 focus:ring-primary outline-none appearance-none">
            <option>Newest</option>
            <option>Popularity</option>
            <option>Rating</option>
          </select>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Year Range</h4>
          <div className="space-y-4">
            <div className="flex justify-between text-xs text-slate-400">
              <span>1990</span>
              <span>2024</span>
            </div>
            <div className="relative h-1 bg-slate-100/10 rounded-full">
              <div className="absolute left-0 right-0 h-full bg-primary rounded-full"></div>
              <div className="absolute top-1/2 left-0 -translate-y-1/2 size-4 bg-primary rounded-full border-2 border-white cursor-pointer"></div>
              <div className="absolute top-1/2 right-0 -translate-y-1/2 size-4 bg-primary rounded-full border-2 border-white cursor-pointer"></div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Minimum Rating</h4>
          <div className="flex gap-1 text-primary">
            {[1, 2, 3, 4].map(i => <Star key={i} className="size-5 fill-current" />)}
            <Star className="size-5" />
            <span className="ml-2 text-sm text-slate-400">4.0+</span>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Categories</h4>
          <div className="space-y-3">
            {['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Documentary', 'Thriller'].map(cat => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <div className={`size-5 rounded border flex items-center justify-center transition-colors ${cat === 'Sci-Fi' ? 'bg-primary border-primary' : 'border-primary/20 group-hover:border-primary'}`}>
                  {cat === 'Sci-Fi' && <CheckCircle className="size-3 text-white" />}
                </div>
                <span className={`text-sm transition-colors ${cat === 'Sci-Fi' ? 'text-primary font-bold' : 'text-slate-400 group-hover:text-slate-200'}`}>{cat}</span>
              </label>
            ))}
          </div>
        </div>
      </aside>

      {/* Results */}
      <div className="flex-1 space-y-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-100">Search Results for <span className="text-primary italic">"Sci-Fi"</span></h2>
          <p className="text-sm text-slate-500 mt-1">Found 124 titles in this category</p>
        </div>

        <div className="flex justify-end gap-2">
          <button className="p-2 bg-primary rounded-lg text-white"><Grid className="size-5" /></button>
          <button className="p-2 bg-surface-dark rounded-lg text-slate-400 hover:text-primary transition-colors"><ListIcon className="size-5" /></button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
          {MOCK_MOVIES.map(movie => (
            <MovieCard key={movie.id} movie={movie} onClick={() => onMovieClick(movie)} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4 pt-10">
          <button className="p-2 text-slate-500 hover:text-primary transition-colors"><ChevronLeft className="size-6" /></button>
          <div className="flex gap-2">
            {[1, 2, 3].map(n => (
              <button key={n} className={`size-10 rounded-lg font-bold text-sm transition-colors ${n === 1 ? 'bg-primary text-white' : 'hover:bg-primary/10 text-slate-400'}`}>
                {n}
              </button>
            ))}
            <span className="text-slate-500 px-2">...</span>
            <button className="size-10 rounded-lg font-bold text-sm text-slate-400 hover:bg-primary/10">12</button>
          </div>
          <button className="p-2 text-slate-500 hover:text-primary transition-colors"><ChevronRight className="size-6" /></button>
        </div>
      </div>
    </div>
  );
};

const ProfilePage = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-20 py-10 space-y-12">
      {/* Profile Header */}
      <section className="bg-surface-dark/40 rounded-2xl p-8 border border-primary/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
              <div className="size-32 rounded-full border-4 border-primary p-1">
                <img 
                  src="https://picsum.photos/seed/user/200" 
                  alt="Avatar" 
                  className="size-full rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <button className="absolute bottom-0 right-0 bg-primary p-2 rounded-full shadow-lg hover:scale-105 transition-transform">
                <Settings className="size-4 text-white" />
              </button>
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-bold text-slate-100">Alex Johnson</h1>
              <p className="text-slate-400 flex items-center justify-center md:justify-start gap-2 mt-1">
                <Verified className="text-primary size-4" />
                Premium Member since Jan 2023
              </p>
              <p className="text-slate-500 text-sm mt-1">alex.johnson@example.com</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-surface-dark hover:bg-primary/10 transition-colors font-bold text-sm border border-primary/10">
              <Settings className="size-4" />
              Account Settings
            </button>
            <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 transition-colors font-bold text-sm text-white shadow-lg shadow-primary/20">
              <LogOut className="size-4" />
              Logout
            </button>
          </div>
        </div>
      </section>

      {/* Watch History */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <History className="text-primary size-6" />
            ประวัติการรับชม (Watch History)
          </h2>
          <button className="text-sm font-medium text-slate-400 hover:text-primary">View All</button>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {MOCK_MOVIES.slice(1, 4).map(movie => (
            <ContinueWatchingCard key={movie.id} movie={movie} onRemove={() => {}} />
          ))}
        </div>
      </section>

      {/* Favorites */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <Heart className="text-primary size-6" />
            หนังโปรด (Favorites)
          </h2>
          <div className="flex items-center gap-2 bg-surface-dark rounded-lg p-1">
            <button className="bg-primary p-1.5 rounded-md shadow-sm"><Grid className="size-4" /></button>
            <button className="p-1.5 rounded-md hover:bg-primary/10"><ListIcon className="size-4" /></button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {MOCK_MOVIES.slice(0, 5).map(movie => (
            <MovieCard key={movie.id} movie={movie} onClick={() => {}} />
          ))}
        </div>
      </section>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleNavigate = (page: string) => {
    setActivePage(page);
    setSelectedMovie(null);
    window.scrollTo(0, 0);
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setActivePage('detail');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={handleNavigate} activePage={activePage} />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage + (selectedMovie?.id || '')}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activePage === 'home' && <HomePage onMovieClick={handleMovieClick} />}
            {activePage === 'detail' && selectedMovie && (
              <MovieDetailPage movie={selectedMovie} onBack={() => handleNavigate('home')} />
            )}
            {activePage === 'search' && <SearchPage onMovieClick={handleMovieClick} />}
            {activePage === 'profile' && <ProfilePage />}
            {activePage === 'favorites' && (
              <div className="max-w-7xl mx-auto px-6 md:px-20 py-10">
                <h2 className="text-3xl font-bold mb-8">My Favorites</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                  {MOCK_MOVIES.slice(0, 8).map(movie => (
                    <MovieCard key={movie.id} movie={movie} onClick={() => handleMovieClick(movie)} />
                  ))}
                </div>
              </div>
            )}
            {activePage === 'watch-history' && (
              <div className="max-w-7xl mx-auto px-6 md:px-20 py-10">
                <h2 className="text-3xl font-bold mb-8">Watch History</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {MOCK_MOVIES.filter(m => m.progress).map(movie => (
                    <ContinueWatchingCard key={movie.id} movie={movie} onRemove={() => {}} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
