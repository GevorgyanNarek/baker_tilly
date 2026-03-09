import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/translations';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { PageMeta } from '@/components/PageMeta';
import { Card, CardContent } from '@/components/ui/card';
import { LinkedinIcon, Mail } from 'lucide-react';
import teamImage from '@/assets/team.jpg';

interface TeamMember {
  name: string;
  position: string;
  linkedin: string;
  email: string;
}

export default function Team() {
  const { t, language } = useLanguage();
  const members = translations[language].team.members as TeamMember[];
  useScrollReveal();

  const seniorStaff = members.slice(0, 3);
  const accountants = members.slice(3);

  return (
    <div className="min-h-screen">
      <PageMeta
        title="Our Team"
        description="Meet the professional team at Business Consult CJSC — experienced accountants and consultants dedicated to your business success in Armenia."
        path="/team"
      />
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={teamImage}
            alt="Our Team"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg">
              {t('team.title')}
            </h1>
            <p className="text-xl text-white drop-shadow-md">
              {t('team.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div data-animate="fade-up" className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t('team.accountantsTitle')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {t('team.description')}
            </p>
          </div>

          {/* Senior Staff */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
            {seniorStaff.map((member, index) => (
              <div key={index} data-animate="fade-up" data-delay={String((index + 1) * 150)}>
                <MemberCard member={member} />
              </div>
            ))}
          </div>

          {/* Accountants */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
            {accountants.map((member, index) => (
              <div key={index} data-animate="fade-up" data-delay={String((index + 1) * 100)}>
                <MemberCard member={member} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qualifications Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div data-animate="zoom" className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold">
              {t('team.qualifications.title')}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t('team.qualifications.text')}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function MemberCard({ member }: { member: TeamMember }) {
  const initials = member.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-6 space-y-4">
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
            <span className="text-2xl font-bold text-primary group-hover:text-primary-foreground">
              {initials}
            </span>
          </div>
          <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
          <p className="text-sm text-primary">{member.position}</p>
        </div>
        <div className="flex justify-center space-x-4 pt-4 border-t border-border">
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
          )}
          <a
            href={`mailto:${member.email}`}
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
