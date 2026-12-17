import { Phone } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useT } from '../i18n/LanguageContext';

export default function Contact() {
  const { t } = useT();

  return (
    <div className="min-h-screen bg-cream-50 md:ml-56">
      <Header />

      <section className="bg-soba-ink text-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-soba-red text-xs font-bold tracking-[0.4em] mb-4">{t.contact.label}</p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-snug mb-5">{t.contact.heading}</h1>
          <p className="text-cream-100/80 max-w-2xl leading-loose">{t.contact.intro}</p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-cream-50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white border border-cream-200 rounded-sm p-6 md:p-8 text-center">
            <h2 className="font-serif text-lg font-bold text-soba-ink mb-2">{t.contact.phoneHeading}</h2>
            <p className="text-sm text-soba-ink/70 mb-3">{t.parentCompany.name}</p>
            <a
              href={`tel:${t.contact.phoneNumber}`}
              className="inline-flex items-center justify-center gap-2 mb-2 py-2 font-serif text-2xl sm:text-3xl md:text-4xl font-black text-soba-ink underline-offset-4 hover:text-soba-red hover:underline"
            >
              <Phone size={24} className="text-soba-red shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{t.contact.phoneNumber}</span>
            </a>
            <p className="text-sm text-soba-ink/70">
              {t.contact.phoneHoursLabel}：{t.contact.phoneHours}
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
