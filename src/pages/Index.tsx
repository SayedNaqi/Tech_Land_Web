import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/features/HeroSection';
import ContentRow from '@/components/features/ContentRow';
import MovieCard from '@/components/features/MovieCard';
import GameCard from '@/components/features/GameCard';
import SoftwareCard from '@/components/features/SoftwareCard';
import ProductCard from '@/components/features/ProductCard';
import SubscriptionSection from '@/components/features/SubscriptionSection';
import SearchModal from '@/components/features/SearchModal';
import { useLanguage } from '@/hooks/useLanguage';
import { MOVIES, SERIES, GAMES, SOFTWARE_LIST, PRODUCTS } from '@/constants/mockData';
import { Film, Gamepad2, ShoppingBag, Shield, Zap, Globe } from 'lucide-react';

export default function Index() {
  const { t, language, isRTL } = useLanguage();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);

  const trending = MOVIES.filter(m => m.isTrending);
  const newMovies = MOVIES.filter(m => m.isNew);
  const allMovies = MOVIES;

  return (
    <div className="min-h-screen bg-background">
      <Header onSearchOpen={() => setSearchOpen(true)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Hero */}
      <div className="pt-16">
        <HeroSection />
      </div>

      {/* Trending Movies */}
      <ContentRow
        title={t.sections.trendingMovies}
        viewAllHref={`/${language}/movies`}
        className="mt-8"
      >
        {(trending.length ? trending : allMovies).map(movie => (
          <MovieCard key={movie.id} item={movie} type="movie" />
        ))}
      </ContentRow>

      {/* New Movies */}
      <ContentRow
        title={t.sections.newMovies}
        viewAllHref={`/${language}/movies`}
      >
        {(newMovies.length ? newMovies : allMovies.slice(2)).map(movie => (
          <MovieCard key={movie.id} item={movie} type="movie" />
        ))}
      </ContentRow>

      {/* Featured Series */}
      <ContentRow
        title={t.sections.featuredSeries}
        viewAllHref={`/${language}/series`}
      >
        {SERIES.map(series => (
          <MovieCard key={series.id} item={series} type="series" />
        ))}
      </ContentRow>

      {/* Feature Banner */}
      <section className="py-12 circuit-bg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: Film,
                title: language === 'fa' ? '۲۴۰۰+ فیلم و سریال' : '2,400+ Movies & Series',
                desc: language === 'fa' ? 'محتوای جدید هر روز اضافه می‌شود' : 'New content added daily',
                color: 'text-primary',
              },
              {
                icon: Gamepad2,
                title: language === 'fa' ? 'فروشگاه بازی' : 'Game Store',
                desc: language === 'fa' ? 'PC، موبایل، کنسول و بازی‌های دیجیتال' : 'PC, Mobile, Console & Digital Keys',
                color: 'text-brand-purple',
              },
              {
                icon: ShoppingBag,
                title: language === 'fa' ? 'بازار فناوری' : 'Tech Marketplace',
                desc: language === 'fa' ? 'بهترین محصولات فناوری با بهترین قیمت' : 'Best tech products at best prices',
                color: 'text-brand-gold',
              },
            ].map((item, i) => (
              <div key={i} className="glass rounded-2xl border border-white/5 p-6 flex items-start gap-4">
                <div className={`p-3 glass rounded-xl ${item.color}`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-base mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Games */}
      <ContentRow
        title={t.sections.topGames}
        viewAllHref={`/${language}/games`}
      >
        {GAMES.map(game => (
          <GameCard key={game.id} game={game} />
        ))}
      </ContentRow>

      {/* Software Store */}
      <ContentRow
        title={t.sections.featuredSoftware}
        viewAllHref={`/${language}/software`}
      >
        {SOFTWARE_LIST.map(sw => (
          <SoftwareCard key={sw.id} software={sw} />
        ))}
      </ContentRow>

      {/* Afghanistan & International Access Banner */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Afghanistan */}
            <div className="glass rounded-2xl border border-green-500/20 p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full -translate-y-8 translate-x-8" />
              <div className="relative">
                <span className="text-2xl mb-3 block">🇦🇫</span>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {language === 'fa' ? 'کاربران افغانستان' : 'Afghanistan Users'}
                </h3>
                <ul className="space-y-1 text-sm text-muted-foreground mb-4">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                    {language === 'fa' ? 'تماشای آنلاین فیلم و سریال رایگان' : 'Watch movies & series online for free'}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {language === 'fa' ? 'دانلود نیاز به اشتراک دارد' : 'Downloads require subscription'}
                  </li>
                </ul>
                <button
                  onClick={() => navigate(`/${language}/movies`)}
                  className="px-4 py-2 bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium rounded-xl hover:bg-green-500/20 transition-all"
                >
                  {language === 'fa' ? 'شروع تماشا' : 'Start Watching'}
                </button>
              </div>
            </div>

            {/* International */}
            <div className="glass rounded-2xl border border-primary/20 p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-8 translate-x-8" />
              <div className="relative">
                <Globe className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {language === 'fa' ? 'کاربران بین‌المللی' : 'International Users'}
                </h3>
                <ul className="space-y-1 text-sm text-muted-foreground mb-4">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {language === 'fa' ? 'اشتراک برای پخش و دانلود لازم است' : 'Subscription required for streaming & downloads'}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {language === 'fa' ? 'پرداخت با USDT TRC20 و HesabPay' : 'Pay with USDT TRC20 or HesabPay'}
                  </li>
                </ul>
                <button
                  onClick={() => navigate(`/${language}/subscriptions`)}
                  className="px-4 py-2 gradient-brand text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all"
                >
                  {language === 'fa' ? 'دریافت اشتراک' : 'Get Subscription'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Marketplace */}
      <ContentRow
        title={t.sections.shopProducts}
        viewAllHref={`/${language}/shop`}
      >
        {PRODUCTS.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ContentRow>

      {/* Subscription Plans */}
      <SubscriptionSection />

      {/* Trust Badges */}
      <section className="py-10 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Shield, text: language === 'fa' ? 'پرداخت امن' : 'Secure Payments', sub: 'USDT & HesabPay' },
              { icon: Zap, text: language === 'fa' ? 'پخش سریع' : 'Fast Streaming', sub: 'ok.ru Powered' },
              { icon: Globe, text: language === 'fa' ? 'دو زبانه' : 'Bilingual', sub: 'FA / EN' },
              { icon: Film, text: language === 'fa' ? 'محتوای تازه' : 'Fresh Content', sub: language === 'fa' ? 'هر روز' : 'Daily Updates' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm font-semibold text-foreground">{item.text}</p>
                <p className="text-xs text-muted-foreground">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
