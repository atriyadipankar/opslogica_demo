import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Heart,
  Award,
  BookOpen,
  Eye,
} from 'lucide-react';
import { doctors, staff } from '../data/team';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const values = [
  {
    icon: Heart,
    title: 'Patient-First Care',
    description:
      'Every decision we make starts with one question: what is best for the patient? We listen, we educate, and we empower you to make informed choices about your oral health.',
  },
  {
    icon: Award,
    title: 'Clinical Excellence',
    description:
      'We hold ourselves to the highest clinical standards, using evidence-based techniques and state-of-the-art technology to deliver outcomes that exceed expectations.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description:
      'Dentistry evolves rapidly. Our team invests hundreds of hours each year in continuing education, staying at the forefront of emerging treatments and techniques.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description:
      'No surprises, no hidden fees. We explain every diagnosis and treatment option clearly, providing upfront pricing so you can plan your care with confidence.',
  },
];

const stats = [
  { value: '15+', label: 'Years Experience' },
  { value: '10,000+', label: 'Happy Patients' },
  { value: '4', label: 'Specialist Doctors' },
  { value: '98%', label: 'Patient Satisfaction' },
];

function DoctorCard({ doctor, index }) {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`card-elegant flex flex-col sm:flex-row gap-6 p-6 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-48 h-60 rounded-2xl object-cover shrink-0"
      />
      <div className="flex flex-col">
        <h3 className="font-heading text-xl text-dark">{doctor.name}</h3>
        <p className="text-primary font-semibold text-sm mt-1">{doctor.role}</p>
        <p className="text-accent text-sm mb-2">{doctor.specialty}</p>
        <p className="text-gray-600 text-sm leading-relaxed mb-3">
          {doctor.bio}
        </p>
        <p className="text-gray-500 text-xs mb-3">{doctor.education}</p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {doctor.certifications.map((cert, i) => (
            <span
              key={i}
              className="bg-cream text-primary rounded-full px-3 py-1 text-xs font-medium"
            >
              {cert}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function StaffCard({ member, index }) {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center text-center transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <img
        src={member.image}
        alt={member.name}
        className="w-32 h-32 rounded-full object-cover mb-4 shadow-md"
      />
      <h4 className="font-heading text-lg text-dark">{member.name}</h4>
      <p className="text-gray-500 text-sm">{member.role}</p>
    </div>
  );
}

function ValueCard({ value, index }) {
  const [ref, isVisible] = useScrollAnimation();
  const IconComponent = value.icon;

  return (
    <div
      ref={ref}
      className={`card-elegant p-6 text-center transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
        <IconComponent className="w-7 h-7 text-primary" />
      </div>
      <h4 className="font-heading text-lg text-dark mb-2">{value.title}</h4>
      <p className="text-gray-600 text-sm leading-relaxed">
        {value.description}
      </p>
    </div>
  );
}

export default function About() {
  const [storyRef, storyVisible] = useScrollAnimation();
  const [statsRef, statsVisible] = useScrollAnimation();

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-[#0f4f42] via-[#1a6b5a] to-[#87a28e] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-4">
            Meet Our Team
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-6">
            Certified professionals dedicated to your smile
          </p>
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">About</span>
          </nav>
        </div>
      </section>

      {/* Clinic Story Section */}
      <section className="py-20 px-4 bg-light">
        <div className="max-w-7xl mx-auto">
          <div
            ref={storyRef}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${
              storyVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            {/* Text Column */}
            <div>
              <h2 className="font-heading text-3xl md:text-4xl text-dark mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                DentaCare Clinic was founded in 2010 by Dr. Sarah Mitchell with a
                simple yet ambitious goal: to create a dental practice where
                clinical excellence and genuine compassion go hand in hand. What
                began as a small two-chair office has grown into one of the most
                trusted dental clinics in the region, serving thousands of
                families across the community.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our mission is to make world-class dental care accessible,
                comfortable, and even enjoyable. We have invested in the latest
                digital imaging, laser dentistry, and 3D treatment planning
                technology so that every patient receives precise diagnoses and
                minimally invasive treatments. From routine cleanings to complex
                full-mouth rehabilitations, we approach every case with the same
                meticulous attention to detail.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Beyond technology, what truly sets DentaCare apart is our people.
                Our team of specialists, hygienists, and support staff share a
                deep commitment to patient-first care. We take the time to
                listen, to explain, and to build relationships that last. Because
                at DentaCare, you are not just a patient — you are family.
              </p>
            </div>

            {/* Image Column */}
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=600&h=400&fit=crop"
                alt="DentaCare Clinic interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Stats Row */}
          <div
            ref={statsRef}
            className={`grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 transition-all duration-700 ${
              statsVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="font-heading text-3xl md:text-4xl text-primary mb-1">
                  {stat.value}
                </p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-dark mb-4">
              Our Doctors
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experienced specialists who combine expertise with a personal
              touch, ensuring you receive the highest standard of dental care.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {doctors.map((doctor, index) => (
              <DoctorCard key={doctor.id} doctor={doctor} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Staff Section */}
      <section className="py-20 px-4 bg-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-dark mb-4">
              Our Support Team
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The friendly faces who make every visit smooth, comfortable, and
              welcoming from the moment you walk through our doors.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {staff.map((member, index) => (
              <StaffCard key={member.name} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-dark mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at DentaCare Clinic.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <ValueCard key={value.title} value={value} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
