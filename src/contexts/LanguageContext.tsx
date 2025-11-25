import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hy';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.team': 'Our Team',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    
    // Home Page
    'home.hero.title': 'Transform Your Business with Expert Consulting',
    'home.hero.subtitle': 'Strategic insights and innovative solutions to drive your success',
    'home.hero.cta': 'Get Started',
    'home.services.title': 'Our Services',
    'home.services.subtitle': 'Comprehensive solutions tailored to your needs',
    'home.testimonials.title': 'What Our Clients Say',
    
    // About Page
    'about.title': 'About Us',
    'about.mission.title': 'Our Mission',
    'about.mission.text': 'To empower businesses through strategic consulting and innovative solutions that drive sustainable growth.',
    'about.vision.title': 'Our Vision',
    'about.vision.text': 'To be the leading consulting partner for businesses seeking transformation and excellence.',
    'about.values.title': 'Our Values',
    'about.story.title': 'Our Story',
    
    // Services Page
    'services.title': 'Our Services',
    'services.subtitle': 'Expert solutions for every business challenge',
    
    // Team Page
    'team.title': 'Meet Our Team',
    'team.subtitle': 'Experienced professionals dedicated to your success',
    
    // Blog Page
    'blog.title': 'Latest Insights',
    'blog.subtitle': 'Industry trends, best practices, and expert analysis',
    'blog.readMore': 'Read More',
    
    // Contact Page
    'contact.title': 'Get in Touch',
    'contact.subtitle': 'We\'d love to hear from you',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone Number',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    'contact.info.title': 'Contact Information',
    'contact.info.address': 'Yerevan, Armenia',
    'contact.info.phone': '+374 XX XXX XXX',
    'contact.info.email': 'info@consulting.am',
  },
  hy: {
    // Navigation
    'nav.home': 'Գլխավոր',
    'nav.about': 'Մեր Մասին',
    'nav.services': 'Ծառայություններ',
    'nav.team': 'Մեր Թիմը',
    'nav.blog': 'Բլոգ',
    'nav.contact': 'Կապ',
    
    // Home Page
    'home.hero.title': 'Փոխակերպեք Ձեր Բизնեսը Փորձագիտական Խորհրդատվությամբ',
    'home.hero.subtitle': 'Ռազմավարական պատկերացումներ և նորարար լուծումներ ձեր հաջողության համար',
    'home.hero.cta': 'Սկսել',
    'home.services.title': 'Մեր Ծառայությունները',
    'home.services.subtitle': 'Համապարփակ լուծումներ՝ հարմարեցված ձեր կարիքներին',
    'home.testimonials.title': 'Ինչ Են Ասում Մեր Հաճախորդները',
    
    // About Page
    'about.title': 'Մեր Մասին',
    'about.mission.title': 'Մեր Առաքելությունը',
    'about.mission.text': 'Հզորացնել բիզնեսները ռազմավարական խորհրդատվության և նորարար լուծումների միջոցով, որոնք խթանում են կայուն աճը։',
    'about.vision.title': 'Մեր Տեսլականը',
    'about.vision.text': 'Լինել առաջատար խորհրդատվական գործընկերը բիզնեսների համար, որոնք փնտրում են փոխակերպում և գերազանցություն։',
    'about.values.title': 'Մեր Արժեքները',
    'about.story.title': 'Մեր Պատմությունը',
    
    // Services Page
    'services.title': 'Մեր Ծառայությունները',
    'services.subtitle': 'Փորձագիտական լուծումներ բիզնեսի յուրաքանչյուր մարտահրավերի համար',
    
    // Team Page
    'team.title': 'Ճանաչեք Մեր Թիմին',
    'team.subtitle': 'Փորձառու մասնագետներ՝ նվիրված ձեր հաջողությանը',
    
    // Blog Page
    'blog.title': 'Վերջին Պատկերացումները',
    'blog.subtitle': 'Արդյունաբերության միտումներ, լավագույն փորձ և փորձագիտական վերլուծություն',
    'blog.readMore': 'Կարդալ ավելին',
    
    // Contact Page
    'contact.title': 'Կապվեք Մեզ Հետ',
    'contact.subtitle': 'Մենք կցանկանայինք լսել ձեզանից',
    'contact.form.name': 'Անուն Ազգանուն',
    'contact.form.email': 'Էլ. հասցե',
    'contact.form.phone': 'Հեռախոսահամար',
    'contact.form.message': 'Հաղորդագրություն',
    'contact.form.submit': 'Ուղարկել',
    'contact.info.title': 'Կապի Տվյալներ',
    'contact.info.address': 'Երևան, Հայաստան',
    'contact.info.phone': '+374 XX XXX XXX',
    'contact.info.email': 'info@consulting.am',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
