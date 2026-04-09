import { Link } from 'react-router-dom';
import { Scan, Heart, Award, Star, ArrowRight, ChevronDown, Phone } from 'lucide-react';
import BookingForm from '../components/BookingForm';
import { services } from '../data/services';
import { galleryItems } from '../data/gallery';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    id: 1,
    quote:
      'I had been terrified of the dentist for years, but the team at DentaCare made me feel completely at ease. My smile makeover exceeded all my expectations. I cannot stop smiling!',
    name: 'Sarah Mitchell',
    treatment: 'Smile Makeover',
    rating: 5,
  },
  {
    id: 2,
    quote:
      'After losing a tooth in an accident, I thought I would never feel confident again. The dental implant looks and feels just like my natural tooth. Truly life-changing work.',
    name: 'James Rodriguez',
    treatment: 'Dental Implant',
    rating: 5,
  },
  {
    id: 3,
    quote:
      'The clear aligner treatment was so much easier than I expected. In just 14 months, my teeth are perfectly straight. The staff checked in on me regularly and made the whole process seamless.',
    name: 'Emily Chen',
    treatment: 'Clear Aligners',
    rating: 5,
  },
];

export default function Home() {
  const [whyRef, whyVisible] = useScrollAnimation();
  const [servicesRef, servicesVisible] = useScrollAnimation();
  const [galleryRef, galleryVisible] = useScrollAnimation();
  const [testimonialsRef, testimonialsVisible] = useScrollAnimation();
  const [ctaRef, ctaVisible] = useScrollAnimation();

  const previewServices = services.slice(0, 3);
  const previewGallery = galleryItems.slice(0, 3);

  return (
    <div className="overflow-hidden">
      {/* ===== 1. Hero Section ===== */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-[#0f4f42] via-[#1a6b5a] to-[#87a28e]">
        {/* Subtle overlay pattern */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&h=1080&fit=crop')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f4f42]/80 via-[#1a6b5a]/70 to-[#87a28e]/60" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-24 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left side */}
            <div className="text-white space-y-8">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight font-[family-name:'Playfair_Display']">
                Your Smile,
                <br />
                Our Passion.
              </h1>
              <p className="text-lg md:text-xl text-white/80 max-w-lg leading-relaxed">
                Experience world-class dental care in a warm, comfortable
                environment. From routine checkups to complete smile
                transformations.
              </p>
              <a
                href="#why-choose-us"
                className="inline-flex items-center gap-2 text-[#c9956b] hover:text-[#d4a87d] font-medium text-lg transition-colors duration-300 group"
              >
                Discover More
                <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
              </a>
            </div>

            {/* Right side - Booking Form */}
            <div className="lg:justify-self-end w-full max-w-md">
              <BookingForm variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. Why Choose Us Section ===== */}
      <section
        id="why-choose-us"
        ref={whyRef}
        className={`py-24 lg:py-32 bg-[#faf6f1] transition-all duration-700 ${
          whyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a6b5a] font-[family-name:'Playfair_Display']">
              A clinic where precision meets compassion.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 - Advanced Technology */}
            <div className="bg-white/10 backdrop-blur-sm border border-[#1a6b5a]/10 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-16 h-16 bg-[#1a6b5a]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Scan className="w-8 h-8 text-[#1a6b5a]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Advanced Technology
              </h3>
              <p className="text-gray-600 leading-relaxed">
                State-of-the-art equipment including 3D imaging, digital
                X-rays, and laser dentistry.
              </p>
            </div>

            {/* Card 2 - Gentle Care */}
            <div className="bg-white/10 backdrop-blur-sm border border-[#1a6b5a]/10 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-16 h-16 bg-[#c9956b]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-[#c9956b]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Gentle Care
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Compassionate approach with sedation options ensuring your
                comfort throughout every procedure.
              </p>
            </div>

            {/* Card 3 - Expert Team */}
            <div className="bg-white/10 backdrop-blur-sm border border-[#1a6b5a]/10 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-16 h-16 bg-[#1a6b5a]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-[#1a6b5a]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Expert Team
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Board-certified specialists with decades of combined experience
                and thousands of happy patients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. Services Preview Section ===== */}
      <section
        ref={servicesRef}
        className={`py-24 lg:py-32 bg-white transition-all duration-700 ${
          servicesVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a6b5a] font-[family-name:'Playfair_Display'] mb-4">
              Our Dental Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive care for every smile
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {previewServices.map((service) => (
              <div
                key={service.id}
                className="group rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative overflow-hidden h-56">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-[#1a6b5a] font-semibold hover:text-[#c9956b] transition-colors duration-300 group/link"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#1a6b5a] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#0f4f42] transition-colors duration-300 shadow-lg shadow-[#1a6b5a]/25"
            >
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== 4. Gallery Preview Section ===== */}
      <section
        ref={galleryRef}
        className={`py-24 lg:py-32 bg-[#faf6f1] transition-all duration-700 ${
          galleryVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a6b5a] font-[family-name:'Playfair_Display'] mb-4">
              See the Results
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real patients, real transformations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {previewGallery.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img
                      src={item.before}
                      alt={`${item.title} - Before`}
                      className="w-full h-40 object-cover"
                    />
                    <span className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                      Before
                    </span>
                  </div>
                  <div className="relative">
                    <img
                      src={item.after}
                      alt={`${item.title} - After`}
                      className="w-full h-40 object-cover"
                    />
                    <span className="absolute bottom-2 right-2 bg-[#1a6b5a]/80 text-white text-xs px-2 py-1 rounded-full">
                      After
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 bg-[#1a6b5a] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#0f4f42] transition-colors duration-300 shadow-lg shadow-[#1a6b5a]/25"
            >
              View Full Gallery
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== 5. Testimonials Section ===== */}
      <section
        ref={testimonialsRef}
        className={`py-24 lg:py-32 bg-white transition-all duration-700 ${
          testimonialsVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a6b5a] font-[family-name:'Playfair_Display'] mb-4">
              What Our Patients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-[#faf6f1] rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Star Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }, (_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[#c9956b] text-[#c9956b]"
                    />
                  ))}
                </div>

                <blockquote className="text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>

                <div className="border-t border-[#1a6b5a]/10 pt-4">
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-[#c9956b]">
                    {testimonial.treatment}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. CTA Section ===== */}
      <section
        ref={ctaRef}
        className={`py-24 lg:py-32 bg-gradient-to-br from-[#0f4f42] via-[#1a6b5a] to-[#87a28e] transition-all duration-700 ${
          ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-[family-name:'Playfair_Display'] mb-6">
            Ready to Transform Your Smile?
          </h2>
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Book your free consultation today and take the first step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#c9956b] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#b8845a] transition-colors duration-300 shadow-lg"
            >
              Book Free Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+1234567890"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-colors duration-300"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
