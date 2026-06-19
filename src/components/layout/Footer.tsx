import { Link } from 'react-router-dom';
import { Film, Tv, Gamepad2, AppWindow, ShoppingBag, Mail, Globe, Shield } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

export default function Footer() {
  const { t, language, isRTL } = useLanguage();

  const platformLinks = [
    { icon: Film, label: t.nav.movies, href: `/${language}/movies` },
    { icon: Tv, label: t.nav.series, href: `/${language}/series` },
    { icon: Gamepad2, label: t.nav.games, href: `/${language}/games` },
    { icon: AppWindow, label: t.nav.software, href: `/${language}/software` },
    { icon: ShoppingBag, label: t.nav.shop, href: `/${language}/shop` },
  ];

  return (
    <footer className="border-t border-white/5 bg-card mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8', isRTL && 'text-right')}>
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to={`/${language}`} className="flex items-center gap-3 mb-4">
              <img
                src="https://cdn-ai.onspace.ai/onspace/project/uploads/eMhXg6ZT6MzmrBPaj8Bbtk/IMG_5000.png"
                alt="TechLand"
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <span className="text-lg font-bold text-white">
                  Tech<span className="gradient-text">Land</span>
                </span>
                <p className="text-[10px] text-muted-foreground">{t.footer.tagline}</p>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-2">
              <a href="mailto:support@techland.app" className="p-2 glass rounded-lg text-muted-foreground hover:text-primary transition-all">
                <Mail className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 glass rounded-lg text-muted-foreground hover:text-primary transition-all">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 glass rounded-lg text-muted-foreground hover:text-primary transition-all">
                <Shield className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">{t.footer.sections.platform}</h4>
            <ul className="space-y-2">
              {platformLinks.map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-all"
                  >
                    <link.icon className="w-3.5 h-3.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={`/${language}/subscriptions`} className="text-sm text-primary font-medium hover:text-primary/80 transition-all">
                  {t.nav.subscriptions} →
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">{t.footer.sections.support}</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-all">{t.footer.links.faq}</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-all">{t.footer.links.contact}</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-all">{t.footer.links.about}</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-all">{t.footer.links.careers}</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">{t.footer.sections.legal}</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-all">{t.footer.links.privacy}</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-all">{t.footer.links.terms}</a></li>
            </ul>
            {/* Payment Badges */}
            <div className="mt-6">
              <p className="text-xs text-muted-foreground mb-2">Accepted Payments</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 glass rounded text-xs text-muted-foreground">HesabPay</span>
                <span className="px-2 py-1 glass rounded text-xs text-muted-foreground">USDT TRC20</span>
              </div>
            </div>
            {/* Region */}
            <div className="mt-4">
              <p className="text-xs text-muted-foreground mb-2">Available In</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 glass rounded text-xs text-green-400">🇦🇫 Afghanistan</span>
                <span className="px-2 py-1 glass rounded text-xs text-primary">🌍 International</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">{t.footer.copyright}</p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground">Powered by</span>
            <span className="text-xs font-medium gradient-text">TechLand Platform v2.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
