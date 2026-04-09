export const chatbotResponses = {
  greetings: [
    "Hello! Welcome to DentaCare Clinic. How can I help you today?",
    "Hi there! I'm here to help with any questions about our dental services."
  ],
  hours: {
    keywords: ['hours', 'open', 'close', 'timing', 'schedule', 'when'],
    response: "Our clinic hours are:\n- Monday to Friday: 8:00 AM - 7:00 PM\n- Saturday: 9:00 AM - 5:00 PM\n- Sunday: 10:00 AM - 2:00 PM (Emergencies only)\n\nWould you like to book an appointment?"
  },
  location: {
    keywords: ['location', 'address', 'where', 'directions', 'find', 'map'],
    response: "We're located at 123 Smile Avenue, Downtown Medical District, New York, NY 10001. Free parking is available. Would you like directions?"
  },
  services: {
    keywords: ['services', 'treatment', 'what do you', 'offer', 'procedures'],
    response: "We offer a wide range of dental services:\n- General Dentistry (checkups, cleanings)\n- Cosmetic Dentistry (veneers, bonding)\n- Teeth Whitening\n- Dental Implants\n- Orthodontics (braces, clear aligners)\n- Emergency Dental Care\n\nWould you like details on any specific service?"
  },
  appointment: {
    keywords: ['appointment', 'book', 'schedule', 'visit', 'consultation', 'free'],
    response: "We'd love to help you book an appointment! You can:\n1. Fill out the booking form on our homepage\n2. Call us at +1 (555) 123-4567\n3. Visit our Contact page\n\nFirst consultations are FREE! Would you like to proceed?"
  },
  insurance: {
    keywords: ['insurance', 'coverage', 'pay', 'cost', 'price', 'payment', 'finance'],
    response: "We accept most major insurance plans including Delta Dental, Cigna, Aetna, and MetLife. We also offer:\n- Flexible payment plans\n- CareCredit financing\n- HSA/FSA accepted\n- In-house payment plans\n\nWould you like to verify your insurance?"
  },
  emergency: {
    keywords: ['emergency', 'urgent', 'pain', 'toothache', 'broken', 'bleeding'],
    response: "For dental emergencies, please call us immediately at +1 (555) 123-4567. We reserve same-day slots for emergencies.\n\nCommon emergencies we handle:\n- Severe toothache\n- Knocked-out tooth\n- Broken teeth\n- Abscess/swelling\n\nIf you're experiencing severe pain, please call now!"
  },
  whitening: {
    keywords: ['whitening', 'whiten', 'bright', 'stain', 'yellow'],
    response: "Our professional whitening options include:\n- In-Office Whitening (1 hour, up to 8 shades brighter)\n- Take-Home Custom Kits\n- Laser Whitening\n\nPrices start from $299. Would you like to book a whitening consultation?"
  },
  implants: {
    keywords: ['implant', 'missing tooth', 'replace tooth', 'gap'],
    response: "Dental implants are our specialty! We offer:\n- Single Tooth Implants\n- Implant-Supported Bridges\n- All-on-4 Full Arch\n- Same-Day Implants\n\nPrices start from $1,499. Free consultation available!"
  },
  default: "I'm not sure I understand. Here are some things I can help with:\n- Clinic hours & location\n- Our services\n- Booking appointments\n- Insurance & payment\n- Emergency care\n\nOr call us at +1 (555) 123-4567 for personalized assistance!"
};

export function getChatbotResponse(message) {
  const lower = message.toLowerCase();

  const categories = ['hours', 'location', 'services', 'appointment', 'insurance', 'emergency', 'whitening', 'implants'];

  for (const cat of categories) {
    const data = chatbotResponses[cat];
    if (data.keywords.some(kw => lower.includes(kw))) {
      return data.response;
    }
  }

  if (lower.match(/^(hi|hello|hey|good morning|good evening|howdy)/)) {
    return chatbotResponses.greetings[Math.floor(Math.random() * chatbotResponses.greetings.length)];
  }

  return chatbotResponses.default;
}
