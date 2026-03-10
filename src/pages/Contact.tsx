import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { PageMeta } from '@/components/PageMeta';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import contactImage from '@/assets/contact.jpg';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export default function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();
  useScrollReveal();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.status === 429) {
        toast({ title: t('contact.form.error.title'), description: t('contact.form.error.rateLimit'), variant: 'destructive' });
        return;
      }
      if (res.status === 422) {
        toast({ title: t('contact.form.error.title'), description: t('contact.form.error.validation'), variant: 'destructive' });
        return;
      }
      if (!res.ok) {
        toast({ title: t('contact.form.error.title'), description: t('contact.form.error.generic'), variant: 'destructive' });
        return;
      }

      toast({ title: t('contact.form.success.title'), description: t('contact.form.success.description') });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch {
      toast({ title: t('contact.form.error.title'), description: t('contact.form.error.network'), variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      <PageMeta
        title="Contact Us"
        description="Get in touch with Business Consult CJSC. Visit us at 22 Republic Square, Yerevan, or call (+374 10) 544307. We're here to help."
        path="/contact"
      />
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={contactImage}
            alt="Contact"
            className="w-full h-full object-cover object-[50%_75%]"
          />
        </div>
        
        {/* Content */}
        {/* <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg">
              {t('contact.title')}
            </h1>
            <p className="text-xl text-white drop-shadow-md">
              {t('contact.subtitle')}
            </p>
          </div>
        </div> */}
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Intro Text */}
          <div data-animate="fade-up" className="text-center mb-12 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t('contact.info.title')}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t('company.tagline')}
            </p>
          </div>

          {/* Google Map */}
          <Card className="overflow-hidden mb-12">
            <div className="w-full h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3047.7654321!2d44.5126!3d40.1776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x406abd1c8b5e6c3b%3A0x3d4b9e0c6c5e6c3b!2sRepublic%20Square%2C%20Yerevan%2C%20Armenia!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Business Consult Location"
              />
            </div>
          </Card>
          
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form - More Compact */}
            <Card data-animate="fade-left" className="shadow-lg">
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="name">{t('contact.form.name')}</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email">{t('contact.form.email')}</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="phone">{t('contact.form.phone')}</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="message">{t('contact.form.message')}</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full"
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={submitting}>
                    {submitting ? t('contact.form.sending') : t('contact.form.submit')}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information - More Compact */}
            <div data-animate="fade-right" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">{t('contact.info.title')}</h2>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-0.5">{t('contact.info.address')}</h3>
                      <p className="text-sm text-muted-foreground">{t('contact.info.addressFull')}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-0.5">{t('contact.info.phone')}</h3>
                      <p className="text-sm text-muted-foreground">{t('company.phone')}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-0.5">{t('contact.info.email')}</h3>
                      <p className="text-sm text-muted-foreground">{t('company.email')}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-0.5">{t('contact.info.hours')}</h3>
                      <p className="text-sm text-muted-foreground">{t('contact.info.weekday')}</p>
                      <p className="text-sm text-muted-foreground">{t('contact.info.weekend')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}