import { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X, ShoppingCart, User, ChevronDown, LogOut, Film, Tv, Gamepad2, AppWindow } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { cn } from '@/lib/utils';
import { MOVIES, SERIES, GAMES, SOFTWARE_LIST } from '@/constants/mockData';
import NotificationBell from '@/components/features/NotificationBell';
import type { Language } from '@/types';

interface HeaderProps {
  onSearchOpen?: () => void;
}

const RECENT_KEY = 'techland_recent_searches';
const MAX_RECENT = 6;

function loadRecent(): string[] {
  try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch { return []; }
}
function saveRecent(queries: string[]) {
  localStorage.setItem(RECENT_KEY, JSON.stringify(queries.slice(0, MAX_RECENT)));
}

interface SearchResult {
  id: string;
  type: 'movie' | 'series' | 'game' | 'software';
  title: string;
  thumbnail: string;
  meta: string;
}

function buildResults(query: string, lang: string): SearchResult[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  const results: SearchResult[] = [];

  MOVIES.filter(m => m.title.toLowerCase().includes(q) || m.titleFa.includes(q)).slice(0, 2).forEach(m => {
    results.push({ id: m.id, type: 'movie', title: lang === 'fa' ? m.titleFa : m.title, thumbnail: m.poster, meta: `${m.year} · ${m.genre[0]}` });
  });
  SERIES.filter(s => s.title.toLowerCase().includes(q) || s.titleFa.includes(q)).slice(0, 2).forEach(s => {
    results.push({ id: s.id, type: 'series', title: lang === 'fa' ? s.titleFa : s.title, thumbnail: s.poster, meta: `${s.year} · ${s.seasons}S` });
  });
  GAMES.filter(g => g.title.toLowerCase().includes(q) || g.titleFa.includes(q)).slice(0, 2).forEach(g => {
    results.push({ id: g.id, type: 'game', title: lang === 'fa' ? g.titleFa : g.title, thumbnail: g.thumbnail, meta: `${g.releaseYear} · ${g.genre[0]}` });
  });
  SOFTWARE_LIST.filter(sw => sw.name.toLowerCase().includes(q) || sw.nameFa.includes(q)).slice(0, 2).forEach(sw => {
    results.push({ id: sw.id, type: 'software', title: lang === 'fa' ? sw.nameFa : sw.name, thumbnail: sw.thumbnail, meta: `v${sw.version} · ${sw.category}` });
  });

  return results;
}

const TYPE_ICONS = {
  movie: Film,
  series: Tv,
  game: Gamepad2,
  software: AppWindow,
};
const TYPE_COLORS = {
  movie: 'text-blue-400',
  series: 'text-purple-400',
  game: 'text-green-400',
  software: 'text-orange-400',
};

export default function Header({ onSearchOpen }: HeaderProps) {
  const { t, language, setLanguage, isRTL } = useLanguage();
  const { user, isLoggedIn, logout } = useAuth();
  const { count: cartCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Search autocomplete state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>(loadRecent);
  const [activeIndex, setActiveIndex] = useState(-1);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchDropdownRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: t.nav.home, href: `/${language}` },
    { label: t.nav.movies, href: `/${language}/movies` },
    { label: t.nav.series, href: `/${language}/series` },
    { label: t.nav.games, href: `/${language}/games` },
    { label: t.nav.software, href: `/${language}/software` },
    { label: t.nav.shop, href: `/${language}/shop` },
  ];

  const isActive = (href: string) => location.pathname === href || location.pathname === href.replace(`/${language}`, '');

  const handleLanguageSwitch = (lang: Language) => {
    setLanguage(lang);
    const newPath = location.pathname.replace(/^\/(en|fa)/, `/${lang}`);
    navigate(newPath || `/${lang}`);
  };

  // Compute autocomplete results
  useEffect(() => {
    setActiveIndex(-1);
    if (searchQuery.trim().length < 1) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(() => {
      setSearchResults(buildResults(searchQuery, language));
    }, 120);
    return () => clearTimeout(timer);
  }, [searchQuery, language]);

  // Click-outside dismiss
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        searchDropdownRef.current && !searchDropdownRef.current.contains(e.target as Node) &&
        searchInputRef.current && !searchInputRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const getResultHref = useCallback((r: SearchResult) => {
    if (r.type === 'movie') return `/${language}/movies/${r.id}`;
    if (r.type === 'series') return `/${language}/series/${r.id}`;
    if (r.type === 'game') return `/${language}/games`;
    return `/${language}/software`;
  }, [language]);

  const handleSelectResult = useCallback((r: SearchResult) => {
    const q = r.title;
    const recent = [q, ...recentSearches.filter(s => s !== q)].slice(0, MAX_RECENT);
    setRecentSearches(recent);
    saveRecent(recent);
    setSearchFocused(false);
    setSearchQuery('');
    navigate(getResultHref(r));
  }, [recentSearches, navigate, getResultHref]);

  const handleSearchSubmit = useCallback((query: string = searchQuery) => {
    if (!query.trim()) return;
    const q = query.trim();
    const recent = [q, ...recentSearches.filter(s => s !== q)].slice(0, MAX_RECENT);
    setRecentSearches(recent);
    saveRecent(recent);
    setSearchFocused(false);
    setSearchQuery('');
    navigate(`/${language}/search?q=${encodeURIComponent(q)}`);
  }, [searchQuery, recentSearches, navigate, language]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    const totalItems = searchResults.length;
    if (!totalItems && !recentSearches.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(prev => Math.min(prev + 1, totalItems - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && searchResults[activeIndex]) {
        handleSelectResult(searchResults[activeIndex]);
      } else {
        handleSearchSubmit();
      }
    } else if (e.key === 'Escape') {
      setSearchFocused(false);
      searchInputRef.current?.blur();
    }
  }, [searchResults, recentSearches, activeIndex, handleSelectResult, handleSearchSubmit]);

  const removeRecentSearch = (term: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = recentSearches.filter(s => s !== term);
    setRecentSearches(updated);
    saveRecent(updated);
  };

  const showDropdown = searchFocused && (searchQuery.length > 0 || recentSearches.length > 0);
  const categoryGroups = (['movie', 'series', 'game', 'software'] as const).map(type => ({
    type,
    results: searchResults.filter(r => r.type === type),
  })).filter(g => g.results.length > 0);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to={`/${language}`} className="flex items-center gap-2 shrink-0">
            <img
              src="https://cdn-ai.onspace.ai/onspace/project/uploads/eMhXg6ZT6MzmrBPaj8Bbtk/IMG_5000.png"
              alt="TechLand"
              className="h-9 w-9 rounded-full object-cover"
            />
            <span className="text-lg font-bold text-white hidden sm:block">
              Tech<span className="gradient-text">Land</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className={cn('hidden lg:flex items-center gap-1', isRTL && 'flex-row-reverse')}>
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  'px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200',
                  isActive(link.href)
                    ? 'text-primary bg-primary/10'
                    : 'text-foreground/70 hover:text-foreground hover:bg-white/5'
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={`/${language}/subscriptions`}
              className="px-3 py-2 text-sm font-medium rounded-lg gradient-brand text-white ml-1"
            >
              {t.nav.subscriptions}
            </Link>
          </nav>

          {/* Right Actions */}
          <div className={cn('flex items-center gap-1.5', isRTL && 'flex-row-reverse')}>

            {/* ── SEARCH BAR with Autocomplete ── */}
            <div className="relative">
              <div className={cn(
                'flex items-center gap-2 h-9 rounded-xl border transition-all duration-200 overflow-visible',
                searchFocused
                  ? 'glass-strong border-primary/40 w-64 sm:w-72'
                  : 'glass border-white/10 w-9 sm:w-44'
              )}>
                <button
                  onClick={() => {
                    if (!searchFocused) {
                      setSearchFocused(true);
                      setTimeout(() => searchInputRef.current?.focus(), 50);
                    } else {
                      handleSearchSubmit();
                    }
                  }}
                  className="shrink-0 w-9 flex items-center justify-center text-foreground/60 hover:text-foreground transition-colors"
                >
                  <Search className="w-4 h-4" />
                </button>
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search movies, games…"
                  className={cn(
                    'flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all',
                    searchFocused ? 'w-full opacity-100' : 'w-0 sm:w-full opacity-0 sm:opacity-100'
                  )}
                />
                {searchQuery && searchFocused && (
                  <button
                    onClick={() => { setSearchQuery(''); searchInputRef.current?.focus(); }}
                    className="shrink-0 w-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Autocomplete Dropdown */}
              {showDropdown && (
                <div
                  ref={searchDropdownRef}
                  className="absolute top-full right-0 mt-1.5 w-80 max-w-[calc(100vw-2rem)] glass-strong border border-white/10 rounded-2xl shadow-2xl shadow-black/60 overflow-hidden z-50 animate-fade-in"
                >
                  {/* Recent Searches */}
                  {searchQuery.length === 0 && recentSearches.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between px-4 pt-3 pb-1.5">
                        <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Recent</span>
                        <button
                          onClick={() => { setRecentSearches([]); saveRecent([]); }}
                          className="text-[11px] text-muted-foreground hover:text-destructive transition-colors"
                        >
                          Clear
                        </button>
                      </div>
                      {recentSearches.map(term => (
                        <button
                          key={term}
                          onClick={() => { setSearchQuery(term); handleSearchSubmit(term); }}
                          className="flex items-center justify-between w-full px-4 py-2.5 hover:bg-white/5 transition-colors group"
                        >
                          <span className="flex items-center gap-2.5 text-sm text-foreground/80">
                            <Search className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                            {term}
                          </span>
                          <X
                            className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:text-destructive"
                            onClick={e => removeRecentSearch(term, e)}
                          />
                        </button>
                      ))}
                      <div className="h-px bg-white/5 mx-4 my-1" />
                    </div>
                  )}

                  {/* Live Results */}
                  {searchQuery.length > 0 && (
                    <>
                      {searchResults.length === 0 ? (
                        <div className="px-4 py-6 text-center">
                          <p className="text-sm text-muted-foreground">No results for "{searchQuery}"</p>
                        </div>
                      ) : (
                        categoryGroups.map(({ type, results }) => {
                          const Icon = TYPE_ICONS[type];
                          const colorClass = TYPE_COLORS[type];
                          const label = type.charAt(0).toUpperCase() + type.slice(1) + 's';
                          return (
                            <div key={type}>
                              <div className="flex items-center gap-1.5 px-4 pt-3 pb-1.5">
                                <Icon className={cn('w-3 h-3', colorClass)} />
                                <span className={cn('text-[11px] font-semibold uppercase tracking-wider', colorClass)}>{label}</span>
                              </div>
                              {results.map((result, idx) => {
                                const flatIdx = searchResults.indexOf(result);
                                return (
                                  <button
                                    key={result.id}
                                    onClick={() => handleSelectResult(result)}
                                    className={cn(
                                      'flex items-center gap-3 w-full px-4 py-2 hover:bg-white/5 transition-colors text-left',
                                      flatIdx === activeIndex && 'bg-white/5'
                                    )}
                                  >
                                    <img
                                      src={result.thumbnail}
                                      alt={result.title}
                                      className="w-9 h-12 rounded-lg object-cover shrink-0 border border-white/10"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <p className="text-sm font-medium text-foreground line-clamp-1">{result.title}</p>
                                      <p className="text-xs text-muted-foreground mt-0.5">{result.meta}</p>
                                    </div>
                                    {flatIdx === activeIndex && (
                                      <ChevronDown className="w-3 h-3 text-primary rotate-[-90deg] shrink-0" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          );
                        })
                      )}

                      {/* See all results */}
                      {searchResults.length > 0 && (
                        <button
                          onClick={() => handleSearchSubmit()}
                          className="flex items-center justify-between w-full px-4 py-3 border-t border-white/5 hover:bg-white/5 transition-colors group"
                        >
                          <span className="text-sm text-primary font-semibold">See all results for "{searchQuery}"</span>
                          <ChevronDown className="w-3.5 h-3.5 text-primary group-hover:translate-x-0.5 transition-transform -rotate-90" />
                        </button>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Cart */}
            <Link
              to={`/${language}/shop`}
              className="relative p-2 rounded-lg text-foreground/60 hover:text-foreground hover:bg-white/5 transition-all"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] font-bold bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {/* Notification Bell */}
            <NotificationBell />

            {/* Language */}
            <div className="hidden sm:flex items-center gap-1 glass rounded-lg px-2 py-1">
              <button
                onClick={() => handleLanguageSwitch('en')}
                className={cn(
                  'text-xs font-medium px-2 py-0.5 rounded transition-all',
                  language === 'en' ? 'bg-primary text-primary-foreground' : 'text-foreground/50 hover:text-foreground'
                )}
              >
                EN
              </button>
              <button
                onClick={() => handleLanguageSwitch('fa')}
                className={cn(
                  'text-xs font-medium px-2 py-0.5 rounded transition-all font-rtl',
                  language === 'fa' ? 'bg-primary text-primary-foreground' : 'text-foreground/50 hover:text-foreground'
                )}
              >
                FA
              </button>
            </div>

            {/* User */}
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/5 transition-all"
                >
                  <img
                    src={user?.avatar || ''}
                    alt={user?.name}
                    className="w-7 h-7 rounded-full object-cover border border-primary/30"
                  />
                  <ChevronDown className="w-3 h-3 text-foreground/50 hidden sm:block" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-1 w-48 glass-strong rounded-xl border border-white/10 shadow-2xl py-2">
                    <div className="px-3 py-2 border-b border-white/10">
                      <p className="text-sm font-medium text-foreground truncate">{user?.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                    </div>
                    <Link
                      to={`/${language}/profile`}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-foreground/80 hover:text-foreground hover:bg-white/5 transition-all"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <User className="w-4 h-4" /> {t.nav.profile}
                    </Link>
                    <button
                      onClick={() => { logout(); setUserMenuOpen(false); }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-all"
                    >
                      <LogOut className="w-4 h-4" /> {t.nav.logout}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to={`/${language}/login`}
                  className="px-3 py-1.5 text-sm font-medium text-foreground/80 hover:text-foreground transition-all"
                >
                  {t.nav.login}
                </Link>
                <Link
                  to={`/${language}/register`}
                  className="px-3 py-1.5 text-sm font-medium rounded-lg gradient-brand text-white transition-all hover:opacity-90"
                >
                  {t.nav.register}
                </Link>
              </div>
            )}

            {/* Mobile Menu */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-foreground/60 hover:text-foreground hover:bg-white/5 transition-all"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {mobileOpen && (
          <div className="lg:hidden py-4 border-t border-white/5 animate-fade-in">
            <nav className="flex flex-col gap-1 mb-4">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'px-4 py-3 text-sm font-medium rounded-lg transition-all',
                    isActive(link.href)
                      ? 'text-primary bg-primary/10'
                      : 'text-foreground/70 hover:text-foreground hover:bg-white/5'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to={`/${language}/subscriptions`}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-sm font-medium rounded-lg gradient-brand text-white"
              >
                {t.nav.subscriptions}
              </Link>
            </nav>
            <div className="flex items-center gap-3 px-4 border-t border-white/5 pt-4">
              <button
                onClick={() => handleLanguageSwitch('en')}
                className={cn(
                  'text-sm font-medium px-3 py-1.5 rounded-lg transition-all',
                  language === 'en' ? 'bg-primary text-primary-foreground' : 'glass text-foreground/70'
                )}
              >
                English
              </button>
              <button
                onClick={() => handleLanguageSwitch('fa')}
                className={cn(
                  'text-sm font-medium px-3 py-1.5 rounded-lg transition-all font-rtl',
                  language === 'fa' ? 'bg-primary text-primary-foreground' : 'glass text-foreground/70'
                )}
              >
                فارسی
              </button>
              {!isLoggedIn && (
                <>
                  <Link
                    to={`/${language}/login`}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-1.5 text-sm font-medium glass rounded-lg text-foreground/80"
                  >
                    {t.nav.login}
                  </Link>
                  <Link
                    to={`/${language}/register`}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-1.5 text-sm font-medium gradient-brand text-white rounded-lg"
                  >
                    {t.nav.register}
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
