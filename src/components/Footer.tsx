import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

import logoImage from '@/assets/logo.png';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <Link to="/" className="w-15 h-10 flex items-center space-x-2">
              <img src={logoImage} alt="Baker Tilly Logo" className="h-10" />
            </Link>
            <p className="text-sm text-accent-foreground/80 my-4">
              Expert consulting services to transform your business
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['home', 'about', 'services', 'team'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'home' ? '/' : `/${item}`}
                    className="text-sm text-accent-foreground/80 hover:text-primary transition-colors"
                  >
                    {t(`nav.${item}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">{t('nav.services')}</h3>
            <ul className="space-y-2">
              <li className="text-sm text-accent-foreground/80">Strategy Consulting</li>
              <li className="text-sm text-accent-foreground/80">Digital Transformation</li>
              <li className="text-sm text-accent-foreground/80">Business Analytics</li>
              <li className="text-sm text-accent-foreground/80">Operations Management</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">{t('contact.info.title')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="text-sm text-accent-foreground/80">
                  {t('contact.info.address')}
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="text-sm text-accent-foreground/80">
                  {t('contact.info.phone')}
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="text-sm text-accent-foreground/80">
                  {t('contact.info.email')}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-accent-foreground/10 text-center">
          <p className="text-sm text-accent-foreground/60">
            © {new Date().getFullYear()} Consulting Group. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
