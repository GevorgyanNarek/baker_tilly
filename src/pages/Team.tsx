import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Mail } from 'lucide-react';

export default function Team() {
  const { t } = useLanguage();

  const team = [
    {
      name: 'Anna Sargsyan',
      nameHy: 'Աննա Սարգսյան',
      position: 'CEO & Founder',
      positionHy: 'Գլխավոր տնօրեն և հիմնադիր',
      bio: 'Strategic leader with 15+ years of experience in management consulting and business transformation.',
      bioHy: 'Ռազմավարական առաջնորդ՝ 15+ տարվա փորձով կառավարչական խորհրդատվության և բիզնես փոխակերպման բնագավառում։',
      initials: 'AS',
    },
    {
      name: 'David Petrosyan',
      nameHy: 'Դավիթ Պետրոսյան',
      position: 'Managing Partner',
      positionHy: 'Կառավարող գործընկեր',
      bio: 'Expert in digital transformation and technology strategy with a track record of successful enterprise implementations.',
      bioHy: 'Փորձագետ թվային փոխակերպման և տեխնոլոգիական ռազմավարության բնագավառում՝ ձեռնարկությունների հաջող իրականացումների փորձով։',
      initials: 'DP',
    },
    {
      name: 'Elena Vardanyan',
      nameHy: 'Էլենա Վարդանյան',
      position: 'Senior Consultant',
      positionHy: 'Ավագ խորհրդատու',
      bio: 'Specializes in organizational development and change management with proven results across diverse industries.',
      bioHy: 'Մասնագիտացած է կազմակերպչական զարգացման և փոփոխությունների կառավարման ոլորտում՝ ապացուցված արդյունքներով տարբեր ճյուղերում։',
      initials: 'EV',
    },
    {
      name: 'Michael Grigoryan',
      nameHy: 'Միքայել Գրիգորյան',
      position: 'Strategy Director',
      positionHy: 'Ռազմավարության տնօրեն',
      bio: 'Leads strategic planning initiatives and helps clients navigate complex market challenges.',
      bioHy: 'Ղեկավարում է ռազմավարական պլանավորման նախաձեռնությունները և օգնում հաճախորդներին նավարկել շուկայի բարդ մարտահրավերները։',
      initials: 'MG',
    },
    {
      name: 'Sophia Harutyunyan',
      nameHy: 'Սոֆյա Հարությունյան',
      position: 'Innovation Lead',
      positionHy: 'Նորարարության ղեկավար',
      bio: 'Drives innovation initiatives and helps organizations build systematic approaches to innovation.',
      bioHy: 'Խթանում է նորարարական նախաձեռնությունները և օգնում կազմակերպություններին կառուցել համակարգված մոտեցումներ նորարարության նկատմամբ։',
      initials: 'SH',
    },
    {
      name: 'Armen Hakobyan',
      nameHy: 'Արմեն Հակոբյան',
      position: 'Operations Expert',
      positionHy: 'Գործառնությունների փորձագետ',
      bio: 'Focuses on operational excellence and process optimization with extensive Lean Six Sigma expertise.',
      bioHy: 'Կենտրոնանում է գործառնական գերազանցության և գործընթացների օպտիմալացման վրա՝ լայն Lean Six Sigma փորձով։',
      initials: 'AH',
    },
    {
      name: 'Narine Gevorgyan',
      nameHy: 'Նարինե Գևորգյան',
      position: 'Analytics Manager',
      positionHy: 'Վերլուծության մենեջեր',
      bio: 'Specializes in business analytics and data-driven decision making to unlock insights for clients.',
      bioHy: 'Մասնագիտացած է բիզնես վերլուծության և տվյալներով պայմանավորված որոշումների կայացման բնագավառում։',
      initials: 'NG',
    },
    {
      name: 'Karen Avetisyan',
      nameHy: 'Կարեն Ավետիսյան',
      position: 'Technology Advisor',
      positionHy: 'Տեխնոլոգիական խորհրդատու',
      bio: 'Provides expert guidance on IT strategy, architecture design, and technology governance.',
      bioHy: 'Տրամադրում է փորձագիտական ուղղորդում IT ռազմավարության, ճարտարապետության դիզայնի և տեխնոլոգիական կառավարման վերաբերյալ։',
      initials: 'KA',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-background to-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
              {t('team.title')}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t('team.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center text-primary-foreground text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                    {member.initials}
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-bold">
                      {member.name}
                    </h3>
                    <p className="text-sm text-primary font-medium">
                      {member.position}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed pt-2">
                      {member.bio}
                    </p>
                  </div>
                  <div className="flex justify-center gap-3 pt-2">
                    <button className="w-9 h-9 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center">
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button className="w-9 h-9 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground">
              Join Our Team
            </h2>
            <p className="text-lg text-primary-foreground/90">
              We're always looking for talented individuals to join our growing team of consultants.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
