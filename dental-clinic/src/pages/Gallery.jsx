import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { galleryItems } from '../data/gallery';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const filterCategories = ['All', 'Cosmetic', 'Whitening', 'Implants', 'Orthodontics'];

function GalleryCard({ item }) {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-700 hover:shadow-xl hover:scale-[1.02] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      {/* Before/After Images */}
      <div className="grid grid-cols-2 gap-0">
        <div className="relative">
          <img
            src={item.before}
            alt={`${item.title} - Before`}
            className="w-full h-48 object-cover"
          />
          <span className="absolute bottom-2 left-2 bg-[#2d3436]/80 text-white text-xs font-semibold px-3 py-1 rounded-full">
            Before
          </span>
        </div>
        <div className="relative">
          <img
            src={item.after}
            alt={`${item.title} - After`}
            className="w-full h-48 object-cover"
          />
          <span className="absolute bottom-2 right-2 bg-[#1a6b5a]/90 text-white text-xs font-semibold px-3 py-1 rounded-full">
            After
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <span className="inline-block bg-[#faf6f1] text-[#c9956b] text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {item.category}
        </span>
        <h3 className="font-heading text-lg text-[#2d3436] mb-2">{item.title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [ctaRef, ctaVisible] = useScrollAnimation();

  const filteredItems =
    activeFilter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-[#0f4f42] via-[#1a6b5a] to-[#87a28e] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-4">
            Our Results
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-6">
            Real patients, real transformations
          </p>
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Gallery</span>
          </nav>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-20 px-4 bg-[#faf6f1]">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filterCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeFilter === category
                    ? 'bg-[#1a6b5a] text-white shadow-lg shadow-[#1a6b5a]/25'
                    : 'bg-white text-gray-600 hover:bg-[#1a6b5a]/10 hover:text-[#1a6b5a] border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredItems.map((item) => (
              <GalleryCard key={item.id} item={item} />
            ))}
          </div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No results found for this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={ctaRef}
        className={`py-20 px-4 bg-gradient-to-br from-[#1a6b5a] to-[#c9956b] transition-all duration-700 ${
          ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="font-heading text-3xl md:text-4xl mb-4">
            Ready for Your Transformation?
          </h2>
          <p className="text-lg text-white/85 mb-8">
            Book a free consultation and take the first step toward your dream smile.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#1a6b5a] px-8 py-3 rounded-full font-semibold hover:bg-[#faf6f1] transition-colors"
          >
            Book a Consultation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
