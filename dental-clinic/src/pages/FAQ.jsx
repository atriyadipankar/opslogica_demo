import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, Search, ArrowRight, Phone } from 'lucide-react';
import { faqs } from '../data/faq';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const categories = ['All', 'General', 'Treatments', 'Emergency'];

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white transition-shadow duration-300 hover:shadow-md">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer"
      >
        <span className="font-semibold text-[#2d3436] pr-4">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-[#1a6b5a] flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className="transition-all duration-300 ease-in-out overflow-hidden"
        style={{ maxHeight: isOpen ? '500px' : '0' }}
      >
        <div className="px-6 pb-5 text-gray-600 leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [ctaRef, ctaVisible] = useScrollAnimation();

  // Flatten all FAQ items with their category
  const allQuestions = faqs.flatMap((cat) =>
    cat.questions.map((item) => ({
      category: cat.category,
      q: item.q,
      a: item.a,
    }))
  );

  // Filter by category
  const filteredByCategory =
    activeCategory === 'All'
      ? allQuestions
      : allQuestions.filter((item) => item.category === activeCategory);

  // Filter by search term
  const filteredQuestions = searchTerm
    ? filteredByCategory.filter(
        (item) =>
          item.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.a.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : filteredByCategory;

  function handleToggle(index) {
    setOpenIndex(openIndex === index ? null : index);
  }

  function handleCategoryChange(category) {
    setActiveCategory(category);
    setOpenIndex(null);
  }

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-[#0f4f42] via-[#1a6b5a] to-[#87a28e] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-6">
            Find answers to common questions
          </p>
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">FAQ</span>
          </nav>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 px-4 bg-[#faf6f1]">
        <div className="max-w-3xl mx-auto">
          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setOpenIndex(null);
              }}
              placeholder="Search questions..."
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 bg-white text-gray-700 placeholder-gray-400 outline-none focus:ring-2 focus:ring-[#1a6b5a]/30 focus:border-[#1a6b5a] transition-all duration-200 text-sm"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3 mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-[#1a6b5a] text-white shadow-lg shadow-[#1a6b5a]/25'
                    : 'bg-white text-gray-600 hover:bg-[#1a6b5a]/10 hover:text-[#1a6b5a] border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredQuestions.length > 0 ? (
              filteredQuestions.map((item, index) => (
                <FAQItem
                  key={`${item.category}-${index}`}
                  question={item.q}
                  answer={item.a}
                  isOpen={openIndex === index}
                  onToggle={() => handleToggle(index)}
                />
              ))
            ) : (
              <div className="text-center py-12">
                <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No questions found matching your search.</p>
              </div>
            )}
          </div>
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
            Still Have Questions?
          </h2>
          <p className="text-lg text-white/85 mb-8">
            Our friendly team is here to help. Reach out to us anytime.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-[#1a6b5a] px-8 py-3 rounded-full font-semibold hover:bg-[#faf6f1] transition-colors"
            >
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+15551234567"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              <Phone className="w-5 h-5" />
              +1 (555) 123-4567
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
