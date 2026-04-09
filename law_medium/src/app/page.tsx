"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiPhone,
  FiStar,
  FiShield,
  FiUsers,
  FiDollarSign,
  FiAward,
  FiBriefcase,
  FiHome,
  FiBookOpen,
} from "react-icons/fi";
import { siteConfig, practiceAreas, testimonials, teamMembers, stats } from "@/data/siteData";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const iconMap: Record<string, React.ReactNode> = {
  scale: <FiBookOpen size={28} />,
  gavel: <FiShield size={28} />,
  briefcase: <FiBriefcase size={28} />,
  home: <FiHome size={28} />,
  users: <FiUsers size={28} />,
  shield: <FiShield size={28} />,
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-primary-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-law.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-900/70 to-primary-900/50" />
        <div className="relative container-custom py-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-3xl"
          >
            <motion.p variants={fadeUp} className="text-primary-200 text-sm uppercase tracking-[0.2em] mb-4 font-medium">
              Trusted Legal Representation
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6">
              Protecting Your Legal{" "}
              <span className="italic text-primary-200">Interests</span> in Montana & Arizona
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-primary-100/80 mb-8 max-w-xl leading-relaxed">
              With over 30 years of combined experience, our team of dedicated attorneys provides
              strategic, results-driven legal representation for individuals and businesses.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary text-base px-10 py-4">
                Free Consultation <FiArrowRight className="ml-2" />
              </Link>
              <a href={`tel:${siteConfig.phone}`} className="btn-secondary text-base px-10 py-4">
                <FiPhone className="mr-2" /> Call Now
              </a>
            </motion.div>

            {/* Practice Area Pills */}
            <motion.div variants={fadeUp} className="mt-12 flex flex-wrap gap-3">
              {practiceAreas.slice(0, 4).map((area) => (
                <Link
                  key={area.id}
                  href={`/services#${area.id}`}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm hover:bg-white/20 transition-colors border border-white/10"
                >
                  {iconMap[area.icon]}
                  <span className="text-xs">{area.title}</span>
                </Link>
              ))}
            </motion.div>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-5 border border-white/10 text-center">
                <p className="text-3xl font-serif font-bold text-white">{stat.value}</p>
                <p className="text-sm text-primary-200 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Client Reviews Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-primary text-sm uppercase tracking-[0.15em] font-medium mb-2">
              Testimonials
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-serif font-bold text-dark">
              Our Clients <span className="italic text-primary">Speak Out</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mt-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className="text-gold fill-current" size={20} />
                ))}
              </div>
              <span className="text-sm text-gray-500">5.0 from 36+ reviews</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {testimonials.map((review, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-gray-50 rounded-2xl p-8 card-hover border border-gray-100"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, j) => (
                    <FiStar key={j} className="text-gold fill-current" size={16} />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-semibold text-sm">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-dark text-sm">{review.name}</p>
                      <p className="text-xs text-gray-400">via {review.source}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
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
              What We Do
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-serif font-bold text-dark">
              Legal Services <span className="italic text-primary">We Provide</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {practiceAreas.map((area) => (
              <motion.div key={area.id} variants={fadeUp}>
                <Link
                  href={`/services#${area.id}`}
                  className="block bg-white rounded-2xl p-8 card-hover border border-gray-100 group h-full"
                >
                  <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform">
                    {iconMap[area.icon]}
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-dark mb-3">{area.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{area.shortDesc}</p>
                  <span className="text-primary font-medium text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                    Learn More <FiArrowRight />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Trust Us Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/courtroom.jpg')] bg-cover bg-center bg-fixed" />
        <div className="absolute inset-0 gradient-overlay" />
        <div className="relative container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-serif font-bold text-white">
              Why Trust <span className="italic text-primary-200">Sterling & Associates?</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <FiAward size={36} />,
                title: "Experienced",
                desc: "30+ years of combined legal experience with a proven track record of success across multiple practice areas.",
              },
              {
                icon: <FiUsers size={36} />,
                title: "Approachable",
                desc: "We take the time to listen, explain your options in plain language, and develop strategies focused on your unique goals.",
              },
              {
                icon: <FiDollarSign size={36} />,
                title: "Affordable",
                desc: "Flexible fee structures including flat fees, contingency arrangements, and payment plans to fit your budget.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/10 hover:bg-white/20 transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-white mx-auto mb-5">
                  {item.icon}
                </div>
                <h3 className="text-xl font-serif font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Preview Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-primary text-sm uppercase tracking-[0.15em] font-medium mb-2">
              Expertise in Action
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-serif font-bold text-dark">
              Meet Our <span className="italic text-primary">Attorneys</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {teamMembers.slice(0, 4).map((member) => (
              <motion.div key={member.id} variants={fadeUp}>
                <Link href={`/about#${member.id}`} className="block group">
                  <div className="flip-card aspect-[3/4] rounded-2xl overflow-hidden">
                    <div className="flip-card-inner relative w-full h-full">
                      {/* Front */}
                      <div className="flip-card-front absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-700 flex flex-col items-center justify-center p-6">
                        <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-white text-3xl font-serif font-bold mb-4">
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <h3 className="text-white font-serif font-semibold text-lg text-center">{member.name}</h3>
                        <p className="text-primary-100 text-sm mt-1">{member.title}</p>
                      </div>
                      {/* Back */}
                      <div className="flip-card-back absolute inset-0 bg-white flex flex-col items-center justify-center p-6 border border-gray-100 rounded-2xl">
                        <h3 className="font-serif font-semibold text-dark text-lg text-center mb-2">{member.name}</h3>
                        <p className="text-primary text-sm font-medium mb-3">{member.title}</p>
                        <div className="flex flex-wrap gap-2 justify-center mb-4">
                          {member.specialties.map((s) => (
                            <span key={s} className="px-3 py-1 bg-primary-50 text-primary text-xs rounded-full">{s}</span>
                          ))}
                        </div>
                        <p className="text-xs text-gray-500">{member.education}</p>
                        <span className="mt-4 text-primary font-medium text-sm flex items-center gap-1">
                          View Profile <FiArrowRight />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link href="/about" className="btn-primary">
              View All Attorneys <FiArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-primary section-padding">
        <div className="container-custom text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              We Are Here to Help
            </motion.h2>
            <motion.p variants={fadeUp} className="text-primary-100/80 text-lg mb-8 max-w-2xl mx-auto">
              Ready to discuss your legal needs? Let&apos;s get started with a free, no-obligation consultation.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
              <a href={`tel:${siteConfig.phone}`} className="btn-secondary px-10 py-4 text-base">
                <FiPhone className="mr-2" /> MT: {siteConfig.phone}
              </a>
              <a href={`tel:${siteConfig.phoneAlt}`} className="btn-secondary px-10 py-4 text-base">
                <FiPhone className="mr-2" /> AZ: {siteConfig.phoneAlt}
              </a>
              <Link href="/contact" className="inline-flex items-center justify-center px-10 py-4 bg-white text-primary-dark font-semibold rounded-md hover:bg-gray-100 transition-all text-base">
                Free Consultation <FiArrowRight className="ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] relative bg-gray-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2719557.724537!2d-114.5!3d46.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x534543202edae1cb%3A0x6b90c001c8bfbbf4!2sMontana!5e0!3m2!1sen!2sus!4v1"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Office Locations"
        />
      </section>
    </>
  );
}
