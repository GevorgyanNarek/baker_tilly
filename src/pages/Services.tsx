import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  Target,
  TrendingUp,
  Users,
  Lightbulb,
  BarChart3,
  Shield,
  Workflow,
  Globe,
  Database,
  Zap,
  Settings,
  Award,
} from 'lucide-react';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Target,
      title: 'Strategy Consulting',
      description:
        'Develop comprehensive business strategies aligned with your vision and market opportunities. We help you define clear objectives and create actionable roadmaps.',
      features: ['Market Analysis', 'Competitive Positioning', 'Growth Strategy', 'Performance Metrics'],
    },
    {
      icon: TrendingUp,
      title: 'Digital Transformation',
      description:
        'Modernize your business operations with cutting-edge technology solutions. We guide you through the digital journey from strategy to implementation.',
      features: ['Technology Assessment', 'Digital Strategy', 'Change Management', 'Implementation Support'],
    },
    {
      icon: Users,
      title: 'Organizational Development',
      description:
        'Build high-performing teams and optimize organizational structure. We help you create a culture of excellence and continuous improvement.',
      features: ['Organizational Design', 'Leadership Development', 'Team Building', 'Culture Transformation'],
    },
    {
      icon: Lightbulb,
      title: 'Innovation Strategy',
      description:
        'Foster innovation and stay ahead of market disruption. We help you identify opportunities and implement systematic innovation processes.',
      features: ['Innovation Workshops', 'Product Development', 'Market Testing', 'Commercialization'],
    },
    {
      icon: BarChart3,
      title: 'Business Analytics',
      description:
        'Leverage data-driven insights to make informed decisions. We provide advanced analytics and reporting solutions tailored to your needs.',
      features: ['Data Strategy', 'Analytics Implementation', 'Dashboard Design', 'Predictive Modeling'],
    },
    {
      icon: Workflow,
      title: 'Operations Management',
      description:
        'Optimize your operations for efficiency and effectiveness. We streamline processes and implement best practices across your organization.',
      features: ['Process Optimization', 'Quality Management', 'Supply Chain', 'Lean Six Sigma'],
    },
    {
      icon: Globe,
      title: 'Market Expansion',
      description:
        'Successfully enter new markets and scale your business. We provide comprehensive market entry strategies and expansion support.',
      features: ['Market Research', 'Entry Strategy', 'Partnership Development', 'Risk Assessment'],
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description:
        'Identify, assess, and mitigate business risks. We help you build resilience and protect your organization from potential threats.',
      features: ['Risk Assessment', 'Compliance', 'Business Continuity', 'Crisis Management'],
    },
    {
      icon: Database,
      title: 'IT Strategy & Governance',
      description:
        'Align your IT strategy with business objectives. We help you optimize technology investments and establish governance frameworks.',
      features: ['IT Strategy', 'Architecture Design', 'Vendor Management', 'Cybersecurity'],
    },
    {
      icon: Zap,
      title: 'Performance Improvement',
      description:
        'Drive sustainable performance improvements across your organization. We identify opportunities and implement solutions that deliver results.',
      features: ['Performance Analysis', 'Benchmarking', 'KPI Development', 'Continuous Improvement'],
    },
    {
      icon: Settings,
      title: 'Change Management',
      description:
        'Navigate organizational change successfully. We provide structured approaches to manage transitions and ensure adoption.',
      features: ['Change Strategy', 'Stakeholder Engagement', 'Communication Planning', 'Training & Support'],
    },
    {
      icon: Award,
      title: 'Excellence Programs',
      description:
        'Achieve operational excellence and industry recognition. We help you implement world-class practices and frameworks.',
      features: ['Best Practices', 'Quality Standards', 'Certification Support', 'Excellence Framework'],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-background to-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
              {t('services.title')}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t('services.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-8 space-y-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-foreground">Key Services:</p>
                    <ul className="space-y-1">
                      {service.features.map((feature, idx) => (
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
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground">
              Need a Custom Solution?
            </h2>
            <p className="text-lg text-primary-foreground/90">
              We tailor our services to meet your unique business needs. Let's discuss how we can help.
            </p>
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="mt-4">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
