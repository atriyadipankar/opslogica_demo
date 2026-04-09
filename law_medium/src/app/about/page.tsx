"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiAward, FiMapPin, FiMail } from "react-icons/fi";
import { teamMembers, stats } from "@/data/siteData";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-24 bg-primary-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/team-hero.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative container-custom text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary-200 text-sm uppercase tracking-[0.2em] mb-3 font-medium"
          >
            Expertise in Action
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold text-white"
          >
            Meet Our <span className="italic text-primary-200">Attorneys</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-primary-100/70 mt-4 max-w-2xl mx-auto"
          >
            A team of dedicated legal professionals committed to protecting your interests
            and achieving the best possible outcomes.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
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

      {/* About the Firm */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-4xl mx-auto"
          >
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-serif font-bold text-dark mb-6 text-center">
              About <span className="italic text-primary">Sterling & Associates</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="space-y-5 text-gray-600 leading-relaxed">
              <p>
                Founded on the principles of integrity, dedication, and results-driven advocacy,
                Sterling & Associates Law Group has been serving individuals and businesses across
                Montana and Arizona for over three decades.
              </p>
              <p>
                Our firm brings together a diverse team of attorneys with expertise spanning estate
                planning, civil litigation, business law, real estate, family law, and criminal
                defense. We believe that exceptional legal representation should be accessible to
                everyone, which is why we offer flexible fee structures and free initial consultations.
              </p>
              <p>
                What sets us apart is our approach: we listen first, then act decisively. Every client
                receives personalized attention from experienced attorneys who are deeply invested in
                achieving the best possible outcome. Our track record speaks for itself &mdash; with a 95%
                success rate and millions of dollars recovered for our clients.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-primary text-sm uppercase tracking-[0.15em] font-medium mb-2">
              Our Legal Team
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-serif font-bold text-dark">
              Attorneys & <span className="italic text-primary">Specialists</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {teamMembers.map((member) => (
              <motion.div
                key={member.id}
                id={member.id}
                variants={fadeUp}
                className="bg-white rounded-2xl overflow-hidden card-hover border border-gray-100 scroll-mt-32"
              >
                {/* Photo Area */}
                <div className="aspect-[4/3] bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center relative">
                  <div className="w-28 h-28 rounded-full bg-white/20 flex items-center justify-center text-white text-4xl font-serif font-bold">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                    {member.barAdmissions.map((state) => (
                      <span key={state} className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full flex items-center gap-1">
                        <FiMapPin size={10} /> {state}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="text-xl font-serif font-semibold text-dark">{member.name}</h3>
                  <p className="text-primary font-medium text-sm mb-3">{member.title}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {member.specialties.map((s) => (
                      <span key={s} className="px-3 py-1 bg-primary-50 text-primary text-xs rounded-full">{s}</span>
                    ))}
                  </div>

                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{member.bio}</p>

                  <div className="flex items-center gap-4 text-xs text-gray-400 pt-4 border-t border-gray-100">
                    <span className="flex items-center gap-1"><FiAward size={12} /> {member.education}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Work With Our Team
          </h2>
          <p className="text-primary-100/80 text-lg mb-8 max-w-2xl mx-auto">
            Schedule a free consultation and let our experienced attorneys evaluate your case.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center px-10 py-4 bg-white text-primary-dark font-semibold rounded-md hover:bg-gray-100 transition-all text-base">
            Free Consultation <FiArrowRight className="ml-2" />
          </Link>
        </div>
      </section>
    </>
  );
}
