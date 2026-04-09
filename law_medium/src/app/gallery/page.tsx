"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiAward, FiTrendingUp } from "react-icons/fi";
import { caseResults, stats } from "@/data/siteData";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const categoryColors: Record<string, string> = {
  "Business Law": "bg-blue-50 text-blue-700",
  "Estate & Probate": "bg-purple-50 text-purple-700",
  "Civil Litigation": "bg-red-50 text-red-700",
  "Real Estate Law": "bg-green-50 text-green-700",
  "Family Law": "bg-pink-50 text-pink-700",
  "Criminal Defense": "bg-orange-50 text-orange-700",
};

export default function GalleryPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-24 bg-primary-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/results-hero.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative container-custom text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary-200 text-sm uppercase tracking-[0.2em] mb-3 font-medium"
          >
            Proven Track Record
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold text-white"
          >
            Case <span className="italic text-primary-200">Results</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-primary-100/70 mt-4 max-w-2xl mx-auto"
          >
            Our results demonstrate our commitment to achieving the best outcomes for our clients.
            Every case is unique, and past results do not guarantee future outcomes.
          </motion.p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-serif font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Results Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-serif font-bold text-dark">
              Notable <span className="italic text-primary">Results</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 mt-3 max-w-2xl mx-auto">
              A selection of our firm&apos;s successful case outcomes across various practice areas.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {caseResults.map((result, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white rounded-2xl p-8 card-hover border border-gray-100 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className={`px-3 py-1 text-xs rounded-full font-medium ${categoryColors[result.category] || "bg-gray-50 text-gray-700"}`}>
                    {result.category}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <FiTrendingUp size={18} />
                  </div>
                </div>
                <h3 className="text-xl font-serif font-semibold text-dark mb-2">{result.title}</h3>
                <div className="text-2xl font-serif font-bold text-primary mb-3">{result.result}</div>
                <p className="text-gray-500 text-sm leading-relaxed">{result.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Disclaimer + CTA */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center mb-12">
            <FiAward size={36} className="text-primary mx-auto mb-4" />
            <h3 className="text-xl font-serif font-semibold text-dark mb-3">
              Disclaimer
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              The case results shown above are representative of the types of matters handled by our firm.
              Each legal matter is unique and the outcome of any particular case depends on a variety of
              factors. Prior results do not guarantee a similar outcome in future cases. This information
              is provided for general informational purposes only.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Ready to Discuss Your Case?
          </h2>
          <p className="text-primary-100/80 text-lg mb-8 max-w-2xl mx-auto">
            Let our experienced attorneys evaluate your situation and develop a winning strategy.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center px-10 py-4 bg-white text-primary-dark font-semibold rounded-md hover:bg-gray-100 transition-all text-base">
            Free Consultation <FiArrowRight className="ml-2" />
          </Link>
        </div>
      </section>
    </>
  );
}
