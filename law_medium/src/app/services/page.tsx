"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiPhone } from "react-icons/fi";
import { practiceAreas, siteConfig } from "@/data/siteData";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-24 bg-primary-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/services-hero.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative container-custom text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary-200 text-sm uppercase tracking-[0.2em] mb-3 font-medium"
          >
            Our Expertise
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold text-white"
          >
            Practice <span className="italic text-primary-200">Areas</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-primary-100/70 mt-4 max-w-2xl mx-auto"
          >
            Comprehensive legal services tailored to protect your interests. Our experienced
            attorneys provide strategic counsel across six core practice areas.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + Services */}
      <section className="section-padding bg-white">
        <div className="container-custom flex flex-col lg:flex-row gap-12">
          {/* Sidebar Navigation */}
          <div className="lg:w-72 shrink-0">
            <div className="lg:sticky lg:top-32">
              <h3 className="text-lg font-serif font-semibold text-dark mb-4">Practice Areas</h3>
              <nav className="space-y-1">
                {practiceAreas.map((area) => (
                  <a
                    key={area.id}
                    href={`#${area.id}`}
                    className="block px-4 py-3 text-sm rounded-lg text-gray-600 hover:text-primary hover:bg-primary-50 transition-colors"
                  >
                    {area.title}
                  </a>
                ))}
              </nav>
              <div className="mt-8 p-6 bg-primary-50 rounded-2xl">
                <h4 className="font-serif font-semibold text-dark mb-2">Need Help?</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Schedule a free consultation to discuss your legal needs.
                </p>
                <a href={`tel:${siteConfig.phone}`} className="btn-primary text-sm w-full justify-center">
                  <FiPhone className="mr-2" /> Call Us
                </a>
              </div>
            </div>
          </div>

          {/* Service Details */}
          <div className="flex-1 space-y-20">
            {practiceAreas.map((area, index) => (
              <motion.div
                key={area.id}
                id={area.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={stagger}
                className="scroll-mt-32"
              >
                <motion.div variants={fadeUp} className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-white text-lg font-bold">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-dark">{area.title}</h2>
                </motion.div>

                <motion.p variants={fadeUp} className="text-gray-600 leading-relaxed mb-8 max-w-3xl">
                  {area.longDesc}
                </motion.p>

                <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {area.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <FiCheck size={14} className="text-primary" />
                      </div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </motion.div>

                <motion.div variants={fadeUp}>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
                  >
                    Schedule a Consultation <FiArrowRight />
                  </Link>
                </motion.div>

                {index < practiceAreas.length - 1 && (
                  <div className="mt-16 border-b border-gray-100" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-primary-100/80 text-lg mb-8 max-w-2xl mx-auto">
            Every legal matter is unique. Let us evaluate your situation and develop a strategy
            tailored to your needs.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center px-10 py-4 bg-white text-primary-dark font-semibold rounded-md hover:bg-gray-100 transition-all text-base">
            Free Consultation <FiArrowRight className="ml-2" />
          </Link>
        </div>
      </section>
    </>
  );
}
