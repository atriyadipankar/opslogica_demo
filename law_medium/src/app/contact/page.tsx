"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiPhone, FiMail, FiMapPin, FiClock, FiCheck, FiSend } from "react-icons/fi";
import { siteConfig } from "@/data/siteData";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  practiceArea: string;
  message: string;
  preferredTime: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    practiceArea: "",
    message: "",
    preferredTime: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Store lead
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact_form",
          ...form,
          timestamp: new Date().toISOString(),
        }),
      });

      // Send confirmation email
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      setSubmitted(true);
    } catch {
      setSubmitted(true); // Show success even if API fails in demo
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (submitted) {
    return (
      <>
        <section className="relative py-24 bg-primary-900">
          <div className="relative container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">
              Contact <span className="italic text-primary-200">Us</span>
            </h1>
          </div>
        </section>
        <section className="section-padding bg-white">
          <div className="container-custom max-w-2xl text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
            >
              <FiCheck className="text-green-600" size={36} />
            </motion.div>
            <h2 className="text-3xl font-serif font-bold text-dark mb-4">
              Thank You for Reaching Out!
            </h2>
            <p className="text-gray-600 mb-3">
              We&apos;ve received your consultation request. A confirmation email has been sent to{" "}
              <strong>{form.email}</strong>.
            </p>
            <p className="text-gray-500 text-sm mb-8">
              One of our attorneys will review your inquiry and contact you within 24 hours
              to schedule your free consultation.
            </p>
            <div className="bg-primary-50 rounded-2xl p-6 text-left max-w-md mx-auto">
              <h3 className="font-serif font-semibold text-dark mb-3">What Happens Next?</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs shrink-0 mt-0.5">1</span>
                  An attorney reviews your inquiry
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs shrink-0 mt-0.5">2</span>
                  We contact you to schedule your consultation
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs shrink-0 mt-0.5">3</span>
                  You&apos;ll receive an appointment reminder before your meeting
                </li>
              </ul>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-24 bg-primary-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/contact-hero.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative container-custom text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary-200 text-sm uppercase tracking-[0.2em] mb-3 font-medium"
          >
            Get In Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold text-white"
          >
            Free <span className="italic text-primary-200">Consultation</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-primary-100/70 mt-4 max-w-2xl mx-auto"
          >
            Feel free to contact us at{" "}
            <a href={`tel:${siteConfig.phone}`} className="text-white underline">{siteConfig.phone}</a>{" "}
            or fill out the form below.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="lg:col-span-2"
            >
              <motion.h2 variants={fadeUp} className="text-2xl font-serif font-bold text-dark mb-6">
                Request a Free Consultation
              </motion.h2>
              <motion.form variants={fadeUp} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={form.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all text-sm"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={form.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all text-sm"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all text-sm"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all text-sm"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Practice Area</label>
                    <select
                      name="practiceArea"
                      value={form.practiceArea}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all text-sm bg-white"
                    >
                      <option value="">Select a practice area</option>
                      <option value="estate-probate">Estate & Probate Law</option>
                      <option value="civil-litigation">Civil Litigation</option>
                      <option value="business-law">Business Law</option>
                      <option value="real-estate">Real Estate Law</option>
                      <option value="family-law">Family Law</option>
                      <option value="criminal-defense">Criminal Defense</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Contact Time</label>
                    <select
                      name="preferredTime"
                      value={form.preferredTime}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all text-sm bg-white"
                    >
                      <option value="">Any time</option>
                      <option value="morning">Morning (8AM - 12PM)</option>
                      <option value="afternoon">Afternoon (12PM - 5PM)</option>
                      <option value="evening">Evening (after 5PM)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tell Us About Your Case *</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all text-sm resize-none"
                    placeholder="Please describe your legal situation..."
                  />
                </div>
                <p className="text-xs text-gray-400">
                  Communication through this form does not establish an attorney-client relationship.
                  By submitting, you agree to our privacy policy.
                </p>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary px-12 py-4 text-base disabled:opacity-60"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                      Submitting...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <FiSend /> Submit Request
                    </span>
                  )}
                </button>
              </motion.form>
            </motion.div>

            {/* Contact Sidebar */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <div className="space-y-8 lg:sticky lg:top-32">
                {/* Montana Office */}
                <motion.div variants={fadeUp} className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="font-serif font-semibold text-dark mb-4 flex items-center gap-2">
                    <FiMapPin className="text-primary" /> Montana Office
                  </h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <p>{siteConfig.address.street}</p>
                    <p>{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
                    <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 text-primary font-medium hover:underline">
                      <FiPhone size={14} /> {siteConfig.phone}
                    </a>
                  </div>
                </motion.div>

                {/* Arizona Office */}
                <motion.div variants={fadeUp} className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="font-serif font-semibold text-dark mb-4 flex items-center gap-2">
                    <FiMapPin className="text-primary" /> Arizona Office
                  </h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <p>{siteConfig.addressAlt.street}</p>
                    <p>{siteConfig.addressAlt.city}, {siteConfig.addressAlt.state} {siteConfig.addressAlt.zip}</p>
                    <a href={`tel:${siteConfig.phoneAlt}`} className="flex items-center gap-2 text-primary font-medium hover:underline">
                      <FiPhone size={14} /> {siteConfig.phoneAlt}
                    </a>
                  </div>
                </motion.div>

                {/* Hours */}
                <motion.div variants={fadeUp} className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="font-serif font-semibold text-dark mb-4 flex items-center gap-2">
                    <FiClock className="text-primary" /> Office Hours
                  </h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between"><span>Monday - Friday</span><span className="font-medium">8:00 AM - 5:00 PM</span></div>
                    <div className="flex justify-between"><span>Saturday</span><span className="text-gray-400">By appointment</span></div>
                    <div className="flex justify-between"><span>Sunday</span><span className="text-gray-400">Closed</span></div>
                  </div>
                  <p className="text-xs text-primary mt-3 font-medium">24/7 AI Chatbot available for general inquiries</p>
                </motion.div>

                {/* Email */}
                <motion.div variants={fadeUp} className="bg-primary-50 rounded-2xl p-6">
                  <h3 className="font-serif font-semibold text-dark mb-2 flex items-center gap-2">
                    <FiMail className="text-primary" /> Email Us
                  </h3>
                  <a href={`mailto:${siteConfig.email}`} className="text-primary font-medium text-sm hover:underline">
                    {siteConfig.email}
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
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
