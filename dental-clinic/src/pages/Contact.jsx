import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ChevronRight, ArrowRight } from 'lucide-react';
import BookingForm from '../components/BookingForm';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['123 Smile Avenue', 'Downtown Medical District', 'New York, NY 10001'],
    link: null,
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+1 (555) 123-4567'],
    link: 'tel:+15551234567',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['hello@dentacare.com'],
    link: 'mailto:hello@dentacare.com',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Mon-Fri: 8AM - 7PM', 'Sat: 9AM - 5PM', 'Sun: 10AM - 2PM (emergencies only)'],
    link: null,
  },
];

function ContactCard({ info, delay }) {
  const [ref, isVisible] = useScrollAnimation();
  const IconComponent = info.icon;

  const content = (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#1a6b5a]/10 flex items-center justify-center">
        <IconComponent className="w-6 h-6 text-[#1a6b5a]" />
      </div>
      <div>
        <h3 className="font-semibold text-[#2d3436] text-lg mb-1">{info.title}</h3>
        {info.lines.map((line, i) => (
          <p key={i} className="text-gray-600 text-sm leading-relaxed">
            {line}
          </p>
        ))}
      </div>
    </div>
  );

  return (
    <div
      ref={ref}
      className={`bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {info.link ? (
        <a href={info.link} className="block hover:text-[#1a6b5a] transition-colors">
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  );
}

export default function Contact() {
  const [mapRef, mapVisible] = useScrollAnimation();

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-[#0f4f42] via-[#1a6b5a] to-[#87a28e] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-4">
            Get In Touch
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-6">
            We'd love to hear from you
          </p>
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Contact</span>
          </nav>
        </div>
      </section>

      {/* Contact Info + Booking Form */}
      <section className="py-20 px-4 bg-[#faf6f1]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Contact Info Cards */}
            <div className="space-y-6">
              <div className="mb-8">
                <h2 className="font-heading text-3xl md:text-4xl text-[#2d3436] mb-3">
                  Contact Information
                </h2>
                <p className="text-gray-600 text-lg">
                  Reach out to us through any of the following channels.
                </p>
              </div>
              {contactInfo.map((info, index) => (
                <ContactCard key={info.title} info={info} delay={index * 100} />
              ))}
            </div>

            {/* Right: Booking Form */}
            <div>
              <BookingForm variant="page" />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section
        ref={mapRef}
        className={`py-20 px-4 bg-white transition-all duration-700 ${
          mapVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl md:text-4xl text-[#2d3436] mb-3">
              Find Us on the Map
            </h2>
            <p className="text-gray-600 text-lg">
              Conveniently located in the Downtown Medical District
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              title="DentaCare Clinic Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.9503398796587!2d-73.99!3d40.7484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzU0LjIiTiA3M8KwNTknMjQuMCJX!5e0!3m2!1sen!2sus!4v1700000000000"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="text-center mt-8">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=40.7484,-73.99"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1a6b5a] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#1a6b5a]/90 transition-colors shadow-lg shadow-[#1a6b5a]/25"
            >
              Navigate Here
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
