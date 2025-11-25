import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, TrendingUp, Users, Lightbulb, Shield, Award } from 'lucide-react';
import heroImage from '@/assets/hero-consulting.jpg';

export default function Home() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Target,
      title: 'Strategy Consulting',
      description: 'Strategic planning and execution to achieve your business goals',
    },
    {
      icon: TrendingUp,
      title: 'Digital Transformation',
      description: 'Modernize your operations with cutting-edge technology solutions',
    },
    {
      icon: Users,
      title: 'Organizational Development',
      description: 'Build high-performing teams and optimize organizational structure',
    },
    {
      icon: Lightbulb,
      title: 'Innovation Strategy',
      description: 'Foster innovation and stay ahead of market disruption',
    },
  ];

  const clients = [
    { name: 'TechCorp', logo: 'TC' },
    { name: 'InnovateNow', logo: 'IN' },
    { name: 'GlobalSolutions', logo: 'GS' },
    { name: 'FutureVentures', logo: 'FV' },
  ];

  const testimonials = [
    {
      quote: 'The strategic insights we received transformed our entire business approach. Exceptional expertise and professionalism.',
      author: 'Sarah Johnson',
      position: 'CEO, TechCorp',
    },
    {
      quote: 'Outstanding consulting services that delivered measurable results. Their team truly understands business transformation.',
      author: 'Michael Chen',
      position: 'Director, InnovateNow',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background to-muted overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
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
            <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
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
          <p className="text-center text-sm font-medium text-muted-foreground mb-8">
            Trusted by leading organizations
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {clients.map((client) => (
              <div
                key={client.name}
                className="flex items-center justify-center w-24 h-24 bg-card rounded-xl shadow-sm"
              >
                <span className="text-2xl font-bold text-primary">{client.logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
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
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline" size="lg">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              {t('home.testimonials.title')}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card">
                <CardContent className="p-8 space-y-4">
                  <Award className="w-8 h-8 text-primary" />
                  <p className="text-lg italic">"{testimonial.quote}"</p>
                  <div className="pt-4 border-t">
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.position}</p>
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
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-primary-foreground/90">
              Let's discuss how we can help you achieve your strategic goals
            </p>
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="mt-4">
                Schedule a Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
