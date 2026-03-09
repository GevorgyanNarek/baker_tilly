import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';

export const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <Globe className="w-4 h-4 text-muted-foreground" />
      <div className="flex gap-1 bg-muted rounded-lg p-1">
        <Button
          variant={language === 'en' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setLanguage('en')}
          className="h-7 px-3 text-xs font-medium"
        >
          EN
        </Button>
        <Button
          variant={language === 'ru' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setLanguage('ru')}
          className="h-7 px-3 text-xs font-medium"
        >
          RU
        </Button>
        <Button
          variant={language === 'hy' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setLanguage('hy')}
          className="h-7 px-3 text-xs font-medium"
        >
          ՀԱՅ
        </Button>
      </div>
    </div>
  );
};
