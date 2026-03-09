import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/translations';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { PageMeta } from '@/components/PageMeta';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, TrendingUp, FileText, GraduationCap } from 'lucide-react';
import heroImage from '@/assets/hero-consulting.jpg';

export default function Home() {
  const { t, language } = useLanguage();
  const clients = translations[language].home.clients.list as string[];
  useScrollReveal();

  const services = [
    { icon: Briefcase, key: 'service1' },
    { icon: TrendingUp, key: 'service2' },
    { icon: FileText, key: 'service3' },
    { icon: GraduationCap, key: 'service4' },
  ];

  return (
    <div className="min-h-screen">
      <PageMeta
        title="Accounting & Business Consulting in Armenia"
        description="Business Consult CJSC — professional accounting, audit, and business consulting in Yerevan, Armenia. Trusted partner since 2001."
        path="/"
      />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background to-muted overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                {t('home.hero.title')}
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-xl">
                {t('home.hero.subtitle')}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact">
                  <Button size="lg" className="group">
                    {t('home.hero.cta')}
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline">
                    {t('nav.services')}
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-highlight-1/20 rounded-3xl blur-3xl" />
              <img
                src={heroImage}
                alt="Consulting professionals"
                className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p data-animate="fade" className="text-center text-sm font-medium text-muted-foreground mb-8">
            {t('home.clients.trusted')}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {clients.map((client, i) => (
              <div
                key={client}
                data-animate="zoom"
                data-delay={String((i + 1) * 100)}
                className="flex items-center justify-center px-6 py-4 bg-card rounded-xl shadow-sm"
              >
                <span className="text-base font-semibold text-primary text-center">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-animate="fade-up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              {t('home.services.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('home.services.subtitle')}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                data-animate="fade-up"
                data-delay={String((index + 1) * 100)}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold">{t(`home.${service.key}.title`)}</h3>
                  <p className="text-muted-foreground">{t(`home.${service.key}.description`)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline" size="lg">
                {t('home.services.viewAll')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div data-animate="zoom" className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground">
              {t('home.cta.title')}
            </h2>
            <p className="text-lg text-primary-foreground/90">
              {t('home.cta.subtitle')}
            </p>
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="mt-4">
                {t('home.cta.button')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}