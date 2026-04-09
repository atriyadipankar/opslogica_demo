import { useState } from 'react';
import { CheckCircle, User, Mail, Phone, Calendar, Clock, Stethoscope, MessageSquare } from 'lucide-react';
import { saveLead, saveAppointment } from '../utils/leadStorage';

const timeSlots = [
  { value: '', label: 'Select preferred time' },
  { value: 'Morning 8-11 AM', label: 'Morning (8 AM - 11 AM)' },
  { value: 'Afternoon 12-3 PM', label: 'Afternoon (12 PM - 3 PM)' },
  { value: 'Evening 4-7 PM', label: 'Evening (4 PM - 7 PM)' },
];

const services = [
  { value: '', label: 'Select a service' },
  { value: 'General Checkup', label: 'General Checkup' },
  { value: 'Cosmetic Dentistry', label: 'Cosmetic Dentistry' },
  { value: 'Teeth Whitening', label: 'Teeth Whitening' },
  { value: 'Dental Implants', label: 'Dental Implants' },
  { value: 'Orthodontics', label: 'Orthodontics' },
  { value: 'Emergency Care', label: 'Emergency Care' },
  { value: 'Other', label: 'Other' },
];

const initialFormState = {
  fullName: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  service: '',
  message: '',
};

export default function BookingForm({ variant = 'hero' }) {
  const [formData, setFormData] = useState(initialFormState);
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const containerClass =
    variant === 'hero'
      ? 'bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8'
      : 'bg-white rounded-2xl shadow-lg p-8';

  const inputClass =
    'w-full rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/30 focus:border-primary px-4 py-3 text-sm text-gray-700 placeholder-gray-400 outline-none transition-all duration-200';

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Save lead
    saveLead({
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      service: formData.service,
      message: formData.message,
      source: 'booking_form',
    });

    // Save appointment
    saveAppointment({
      patientName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      date: formData.date,
      time: formData.time,
      service: formData.service,
      message: formData.message,
    });

    setSubmittedEmail(formData.email);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData(initialFormState);
      setSubmitted(false);
      setSubmittedEmail('');
    }, 3000);
  }

  if (submitted) {
    return (
      <div className={containerClass}>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Thank you!</h3>
          <p className="text-gray-600 leading-relaxed">
            We'll contact you shortly to confirm your appointment. A confirmation email will be sent to{' '}
            <span className="font-semibold text-primary">{submittedEmail}</span>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClass}>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Book Your Free Consultation</h2>
        <p className="text-gray-500 mt-1 text-sm">Start your journey to a perfect smile</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Full Name"
            required
            className={`${inputClass} pl-10`}
          />
        </div>

        {/* Email */}
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
            className={`${inputClass} pl-10`}
          />
        </div>

        {/* Phone */}
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            required
            className={`${inputClass} pl-10`}
          />
        </div>

        {/* Date & Time Row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={today}
              required
              className={`${inputClass} pl-10`}
            />
          </div>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              className={`${inputClass} pl-10 appearance-none`}
            >
              {timeSlots.map((slot) => (
                <option key={slot.value} value={slot.value}>
                  {slot.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Service */}
        <div className="relative">
          <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className={`${inputClass} pl-10 appearance-none`}
          >
            {services.map((svc) => (
              <option key={svc.value} value={svc.value}>
                {svc.label}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Any additional notes or concerns (optional)"
            rows={3}
            className={`${inputClass} pl-10 resize-none`}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-primary text-white font-semibold py-3 rounded-full hover:bg-primary/90 transition-colors duration-200 shadow-lg shadow-primary/25"
        >
          Request Consultation
        </button>
      </form>
    </div>
  );
}
