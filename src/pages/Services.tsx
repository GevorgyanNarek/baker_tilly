import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/translations';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { PageMeta } from '@/components/PageMeta';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  Calculator,
  FileText,
  Shield,
  Briefcase,
  TrendingUp,
  Users,
  BarChart3,
  Monitor,
  GraduationCap,
} from 'lucide-react';
import servicesImage from '@/assets/services.jpg';

export default function Services() {
  const { t, language } = useLanguage();
  const langServices = translations[language].services as unknown as Record<string, { title: string; description: string; features: string[] }>;
  useScrollReveal();

  const services = [
    {
      icon: Calculator,
      key: 'accounting',
    },
    {
      icon: FileText,
      key: 'taxConsulting',
    },
    {
      icon: Shield,
      key: 'taxAudit',
    },
    {
      icon: Briefcase,
      key: 'business',
    },
    {
      icon: TrendingUp,
      key: 'financial',
    },
    {
      icon: Users,
      key: 'hr',
    },
    {
      icon: BarChart3,
      key: 'research',
    },
    {
      icon: Monitor,
      key: 'it',
    },
    {
      icon: GraduationCap,
      key: 'training',
    },
  ];

  return (
    <div className="min-h-screen">
      <PageMeta
        title="Our Services"
        description="Explore Business Consult's full range of services: accounting, audit, tax consulting, business registration, and financial management in Armenia."
        path="/services"
      />
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={servicesImage}
            alt="Our Services"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg">
              {t('services.title')}
            </h1>
            <p className="text-xl text-white drop-shadow-md">
              {t('services.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {services.map((service, index) => (
              <Card
                key={index}
                data-animate="fade-up"
                data-delay={String((index % 3) * 150)}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div className="mt-6">
                    <h3 className="text-2xl font-bold mb-3">
                      {t(`services.${service.key}.title`)}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {t(`services.${service.key}.description`)}
                    </p>
                  </div>
                  <div className="space-y-2 mt-auto pt-6">
                    <p className="text-sm font-semibold text-foreground">
                      {t('services.keyServices')}
                    </p>
                    <ul className="space-y-1">
                      {langServices[service.key].features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div data-animate="zoom" className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground">
              {t('services.cta.title')}
            </h2>
            <p className="text-lg text-primary-foreground/90">
              {t('services.cta.subtitle')}
            </p>
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="mt-4">
                {t('services.cta.button')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}