import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';

import logoImage from '@/assets/logo.png';


export const Header = () => {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { key: 'home', path: '/' },
    { key: 'about', path: '/about' },
    { key: 'services', path: '/services' },
    { key: 'team', path: '/team' },
    { key: 'contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80 border-b border-border shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="w-15 h-10 flex items-center space-x-2">
              <img src={logoImage} alt="Baker Tilly Logo" className="h-9" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <NavLink key={item.key} to={item.path} end={item.path === '/'}>
                {({ isActive }) => (
                  <Button
                    variant="ghost"
                    className={cn(
                      'text-sm font-medium relative transition-colors',
                      isActive
                        ? 'text-primary font-semibold hover:bg-transparent hover:text-primary after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[2px] after:bg-primary after:rounded-full'
                        : 'text-foreground/70 hover:text-foreground hover:bg-transparent'
                    )}
                  >
                    {t(`nav.${item.key}`)}
                  </Button>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Language Switcher */}
          <div className="hidden md:flex">
            <LanguageSwitcher />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.key}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {({ isActive }) => (
                    <Button
                      variant="ghost"
                      className={cn(
                        'w-full justify-start',
                        isActive && 'bg-primary/10 text-primary font-semibold'
                      )}
                    >
                      {t(`nav.${item.key}`)}
                    </Button>
                  )}
                </NavLink>
              ))}
              <div className="pt-4 border-t border-border">
                <LanguageSwitcher />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
