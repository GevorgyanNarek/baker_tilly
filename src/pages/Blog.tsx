import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';

export default function Blog() {
  const { t } = useLanguage();

  const posts = [
    {
      title: 'Digital Transformation: A Strategic Imperative for Modern Businesses',
      titleHy: 'Թվային փոխակերպում. ռազմավարական անհրաժեշտություն ժամանակակից բիզնեսների համար',
      excerpt: 'Explore how digital transformation is reshaping industries and what it means for your organization\'s future.',
      excerptHy: 'Ուսումնասիրեք, թե ինչպես է թվային փոխակերպումը վերաձևավորում արդյունաբերությունները և ինչ է նշանակում ձեր կազմակերպության ապագայի համար։',
      category: 'Digital Strategy',
      categoryHy: 'Թվային ռազմավարություն',
      author: 'Anna Sargsyan',
      date: '2024-01-15',
      readTime: '8 min read',
    },
    {
      title: 'Building Resilient Organizations in Uncertain Times',
      titleHy: 'Կայուն կազմակերպությունների ստեղծում անորոշ ժամանակներում',
      excerpt: 'Learn strategies to build organizational resilience and navigate through periods of uncertainty and change.',
      excerptHy: 'Սովորեք ռազմավարություններ կազմակերպչական կայունություն ստեղծելու և անորոշության և փոփոխությունների ժամանակաշրջաններում նավարկելու համար։',
      category: 'Leadership',
      categoryHy: 'Առաջնորդություն',
      author: 'David Petrosyan',
      date: '2024-01-10',
      readTime: '6 min read',
    },
    {
      title: 'The Role of Data Analytics in Strategic Decision Making',
      titleHy: 'Տվյալների վերլուծության դերը ռազմավարական որոշումների կայացման գործում',
      excerpt: 'Discover how data analytics can transform your decision-making process and drive better business outcomes.',
      excerptHy: 'Բացահայտեք, թե ինչպես կարող է տվյալների վերլուծությունը փոխակերպել ձեր որոշումների կայացման գործընթացը և խթանել բիզնեսի ավելի լավ արդյունքները։',
      category: 'Analytics',
      categoryHy: 'Վերլուծություն',
      author: 'Narine Gevorgyan',
      date: '2024-01-05',
      readTime: '7 min read',
    },
    {
      title: 'Innovation Culture: Fostering Creativity in the Workplace',
      titleHy: 'Նորարարության մշակույթ. ստեղծագործականության խթանում աշխատավայրում',
      excerpt: 'Practical approaches to creating an innovation-driven culture that empowers teams and drives growth.',
      excerptHy: 'Գործնական մոտեցումներ նորարարությամբ պայմանավորված մշակույթի ստեղծմանը, որը հզորացնում է թիմերին և խթանում աճը։',
      category: 'Innovation',
      categoryHy: 'Նորարարություն',
      author: 'Sophia Harutyunyan',
      date: '2023-12-28',
      readTime: '5 min read',
    },
    {
      title: 'Operational Excellence: Continuous Improvement Methodologies',
      titleHy: 'Գործառնական գերազանցություն. շարունակական բարելավման մեթոդաբանություն',
      excerpt: 'A comprehensive guide to implementing continuous improvement practices using Lean and Six Sigma principles.',
      excerptHy: 'Համապարփակ ուղեցույց՝ շարունակական բարելավման պրակտիկաները Lean և Six Sigma սկզբունքների միջոցով իրականացնելու համար։',
      category: 'Operations',
      categoryHy: 'Գործառնություններ',
      author: 'Armen Hakobyan',
      date: '2023-12-20',
      readTime: '9 min read',
    },
    {
      title: 'Change Management: Leading Successful Transformations',
      titleHy: 'Փոփոխությունների կառավարում. հաջող փոխակերպումների ղեկավարում',
      excerpt: 'Best practices for leading organizational change and ensuring successful adoption across all levels.',
      excerptHy: 'Լավագույն պրակտիկա կազմակերպչական փոփոխությունների ղեկավարման և բոլոր մակարդակներում հաջող ընդունման ապահովման համար։',
      category: 'Change Management',
      categoryHy: 'Փոփոխությունների կառավարում',
      author: 'Elena Vardanyan',
      date: '2023-12-15',
      readTime: '6 min read',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-background to-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
              {t('blog.title')}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t('blog.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <CardContent className="p-0 flex flex-col h-full">
                  {/* Thumbnail placeholder */}
                  <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-highlight-1/20 rounded-t-xl flex items-center justify-center">
                    <div className="text-6xl font-bold text-primary/30">
                      {post.category.charAt(0)}
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-4 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="secondary" className="text-xs">
                        {post.category}
                      </Badge>
                    </div>
                    
                    <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    
                    <div className="pt-4 border-t border-border space-y-3">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{post.readTime}</span>
                      </div>
                      <Button variant="ghost" className="group/btn w-full justify-between mt-2">
                        {t('blog.readMore')}
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-12">
            <Button variant="outline" size="sm">Previous</Button>
            <Button variant="default" size="sm">1</Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
