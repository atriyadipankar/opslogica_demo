import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle,
  ChevronRight,
  Stethoscope,
  Sparkles,
  Sun,
  Wrench,
  AlignCenter,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { services } from '../data/services';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const iconMap = {
  Stethoscope,
  Sparkles,
  Sun,
  Wrench,
  AlignCenter,
  AlertCircle,
};

function ServiceCard({ service }) {
  const [expanded, setExpanded] = useState(false);
  const [ref, isVisible] = useScrollAnimation();
  const IconComponent = iconMap[service.icon];

  return (
    <div
      ref={ref}
      id={service.id}
      className={`card-elegant flex flex-col overflow-hidden transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-52 object-cover rounded-t-xl transition-transform duration-500 hover:scale-105"
        />
      </div>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-3 mb-3">
          {IconComponent && (
            <IconComponent className="w-6 h-6 text-primary" />
          )}
          <h3 className="font-heading text-xl text-dark">{service.title}</h3>
        </div>

        <p className="text-gray-600 mb-4">{service.shortDesc}</p>

        <span className="inline-block self-start bg-cream text-primary rounded-full px-4 py-1 text-sm font-semibold mb-4">
          {service.price}
        </span>

        <ul className="space-y-2 mb-4">
          {service.features.slice(0, 4).map((feature, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {expanded && (
          <div className="mb-4 text-gray-600 text-sm leading-relaxed animate-fade-in">
            {service.fullDesc}
          </div>
        )}

        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-auto inline-flex items-center gap-1 text-primary font-semibold hover:text-accent transition-colors cursor-pointer"
        >
          {expanded ? 'Show Less' : 'Learn More'}
          <ArrowRight
            className={`w-4 h-4 transition-transform duration-300 ${
              expanded ? 'rotate-90' : ''
            }`}
          />
        </button>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <main>
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-[#0f4f42] via-[#1a6b5a] to-[#87a28e] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-4">
            Our Dental Services
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-6">
            Comprehensive care tailored to your unique needs
          </p>
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Services</span>
          </nav>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-light">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary to-accent">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="font-heading text-3xl md:text-4xl mb-4">
            Not sure which treatment is right for you?
          </h2>
          <p className="text-lg text-white/85 mb-8">
            Book a free consultation and our experts will create a personalized
            treatment plan.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-cream transition-colors"
          >
            Book a Consultation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
