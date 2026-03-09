import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { PageMeta } from '@/components/PageMeta';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Eye, Heart, Award, Users, TrendingUp } from 'lucide-react';
import aboutImage from '@/assets/about.jpg';

export default function About() {
  const { t } = useLanguage();
  useScrollReveal();

  const values = [
    { icon: Heart, key: 'value1' },
    { icon: Award, key: 'value2' },
    { icon: Users, key: 'value3' },
    { icon: TrendingUp, key: 'value4' },
  ];

  const timeline = [
    { key: 'timeline1' },
    { key: 'timeline2' },
    { key: 'timeline3' },
    { key: 'timeline4' },
    { key: 'timeline5' },
  ];

  const stats = [
    { key: 'stat1' },
    { key: 'stat2' },
    { key: 'stat3' },
    { key: 'stat4' },
  ];

  const partners = [
    'partner1', 'partner2', 'partner3', 'partner4',
    'partner5', 'partner6', 'partner7', 'partner8'
  ];

  return (
    <div className="min-h-screen">
      <PageMeta
        title="About Us"
        description="Learn about Business Consult CJSC — our mission, values, and history of providing expert accounting and consulting services in Armenia since 2001."
        path="/about"
      />
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={aboutImage}
            alt="About Us"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg">
              {t('about.title')}
            </h1>
            <p className="text-xl text-white drop-shadow-md">
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card data-animate="fade-left" className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8 space-y-4">
                <Target className="w-12 h-12 text-primary" />
                <h2 className="text-2xl font-bold">{t('about.mission.title')}</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t('about.mission.text')}
                </p>
              </CardContent>
            </Card>
            <Card data-animate="fade-right" className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8 space-y-4">
                <Eye className="w-12 h-12 text-primary" />
                <h2 className="text-2xl font-bold">{t('about.vision.title')}</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t('about.vision.text')}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div data-animate="fade-up" className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t('about.values.title')}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={index}
                data-animate="fade-up"
                data-delay={String((index + 1) * 100)}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <value.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold">{t(`about.values.${value.key}.title`)}</h3>
                  <p className="text-muted-foreground">{t(`about.values.${value.key}.description`)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t('about.story.title')}
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} data-animate="fade-left" data-delay={String(index * 100)} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-24 text-right">
                    <span className="text-2xl font-bold text-primary">
                      {t(`about.story.${item.key}.year`)}
                    </span>
                  </div>
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-primary group-hover:scale-125 transition-transform" />
                    {index < timeline.length - 1 && (
                      <div className="w-0.5 h-full bg-border mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <p className="text-lg text-foreground">{t(`about.story.${item.key}.event`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} data-animate="zoom" data-delay={String(index * 150)} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-2">
                  {t(`about.stats.${stat.key}.number`)}
                </div>
                <div className="text-primary-foreground/80">{t(`about.stats.${stat.key}.label`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* International Partners */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div data-animate="fade-up" className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t('about.partners.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('about.partners.subtitle')}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {partners.map((partner, index) => (
              <Card key={index} data-animate="zoom" data-delay={String((index % 4) * 100)} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6 text-center">
                  <p className="text-sm font-medium text-foreground">
                    {t(`about.partners.${partner}`)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}