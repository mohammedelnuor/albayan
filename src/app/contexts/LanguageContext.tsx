'use client'

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations } from '../translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations.en) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    // تحميل اللغة المحفوظة من localStorage
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ar')) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    
    // تحديث اتجاه الصفحة مع انتقال سلس
    const html = document.documentElement;
    html.style.transition = 'all 0.3s ease-in-out';
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    html.lang = lang;
    
    // إضافة تأثير بصري للتغيير
    html.style.opacity = '0.8';
    setTimeout(() => {
      html.style.opacity = '1';
    }, 150);
  };

  const t = (key: keyof typeof translations.en): string => {
    return translations[language][key];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
} 