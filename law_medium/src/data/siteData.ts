export const siteConfig = {
  name: "Sterling & Associates Law Group",
  tagline: "Protecting Your Legal Interests",
  phone: "(555) 203-9303",
  phoneAlt: "(555) 999-1728",
  email: "info@sterlinglaw.com",
  address: {
    street: "2425 West Central Avenue, Suite 200",
    city: "Missoula",
    state: "MT",
    zip: "59801",
  },
  addressAlt: {
    street: "15331 W. Bell Rd, Suite 322",
    city: "Surprise",
    state: "AZ",
    zip: "85374",
  },
  hours: "Monday - Friday: 8:00 AM - 5:00 PM",
  social: {
    facebook: "#",
    linkedin: "#",
    twitter: "#",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Practice Areas",
    href: "/services",
    children: [
      { label: "Estate & Probate Law", href: "/services#estate-probate" },
      { label: "Civil Litigation", href: "/services#civil-litigation" },
      { label: "Business Law", href: "/services#business-law" },
      { label: "Real Estate Law", href: "/services#real-estate" },
      { label: "Family Law", href: "/services#family-law" },
      { label: "Criminal Defense", href: "/services#criminal-defense" },
    ],
  },
  { label: "Our Team", href: "/about" },
  { label: "Results", href: "/gallery" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const practiceAreas = [
  {
    id: "estate-probate",
    title: "Estate & Probate Law",
    icon: "scale",
    shortDesc: "Comprehensive estate planning, wills, trusts, and probate administration.",
    longDesc:
      "Our estate and probate team helps families plan for the future with wills, trusts, powers of attorney, and comprehensive estate plans. We also guide executors and beneficiaries through the probate process with compassion and efficiency.",
    features: [
      "Will Drafting & Updates",
      "Trust Creation & Administration",
      "Probate & Estate Administration",
      "Power of Attorney",
      "Healthcare Directives",
      "Estate Tax Planning",
    ],
    image: "/images/estate-law.jpg",
  },
  {
    id: "civil-litigation",
    title: "Civil Litigation",
    icon: "gavel",
    shortDesc: "Aggressive representation in civil disputes and litigation matters.",
    longDesc:
      "When disputes arise, our litigation team provides strategic and aggressive representation. From contract disputes to personal injury claims, we fight to protect your rights in and out of the courtroom.",
    features: [
      "Contract Disputes",
      "Personal Injury",
      "Property Disputes",
      "Employment Litigation",
      "Insurance Claims",
      "Appeals",
    ],
    image: "/images/civil-litigation.jpg",
  },
  {
    id: "business-law",
    title: "Business Law",
    icon: "briefcase",
    shortDesc: "Strategic legal counsel for businesses of all sizes.",
    longDesc:
      "From startup formation to complex corporate transactions, our business law team provides strategic counsel to help your business grow and thrive. We handle entity formation, contracts, mergers, and compliance matters.",
    features: [
      "Business Formation & Structuring",
      "Contract Drafting & Review",
      "Mergers & Acquisitions",
      "Commercial Transactions",
      "Business Compliance",
      "Partnership Agreements",
    ],
    image: "/images/business-law.jpg",
  },
  {
    id: "real-estate",
    title: "Real Estate Law",
    icon: "home",
    shortDesc: "Expert guidance for all real estate transactions and disputes.",
    longDesc:
      "Whether you're buying, selling, or developing property, our real estate attorneys ensure your interests are protected. We handle residential and commercial transactions, title issues, and property disputes.",
    features: [
      "Residential Transactions",
      "Commercial Real Estate",
      "Title Examination",
      "Zoning & Land Use",
      "Landlord-Tenant Disputes",
      "Property Development",
    ],
    image: "/images/real-estate.jpg",
  },
  {
    id: "family-law",
    title: "Family Law",
    icon: "users",
    shortDesc: "Compassionate advocacy in family legal matters.",
    longDesc:
      "Our family law team handles sensitive matters with the care and discretion they deserve. From divorce and custody to adoption and support modifications, we advocate for the best interests of you and your family.",
    features: [
      "Divorce & Separation",
      "Child Custody & Support",
      "Adoption",
      "Prenuptial Agreements",
      "Domestic Violence Protection",
      "Modifications & Enforcement",
    ],
    image: "/images/family-law.jpg",
  },
  {
    id: "criminal-defense",
    title: "Criminal Defense",
    icon: "shield",
    shortDesc: "Vigorous defense of your rights and freedom.",
    longDesc:
      "Facing criminal charges can be overwhelming. Our defense attorneys bring decades of experience to protect your rights, freedom, and reputation. We handle misdemeanors, felonies, DUI, and white-collar offenses.",
    features: [
      "DUI / DWI Defense",
      "Felony Defense",
      "Misdemeanor Defense",
      "White Collar Crimes",
      "Drug Offenses",
      "Expungement",
    ],
    image: "/images/criminal-defense.jpg",
  },
];

export const teamMembers = [
  {
    id: "james-sterling",
    name: "James R. Sterling",
    title: "Managing Partner",
    specialties: ["Business Law", "Mergers & Acquisitions"],
    bio: "With over 25 years of experience, James leads the firm with a focus on business law and complex corporate transactions. He has successfully guided hundreds of businesses through critical legal matters.",
    education: "J.D., Harvard Law School",
    barAdmissions: ["Montana", "Arizona"],
    image: "/images/team/james-sterling.jpg",
  },
  {
    id: "sarah-mitchell",
    name: "Sarah L. Mitchell",
    title: "Senior Partner",
    specialties: ["Estate & Probate Law", "Tax Planning"],
    bio: "Sarah brings compassion and precision to estate planning and probate matters. Her clients trust her to protect their families' futures with comprehensive estate plans.",
    education: "J.D., Yale Law School",
    barAdmissions: ["Montana"],
    image: "/images/team/sarah-mitchell.jpg",
  },
  {
    id: "michael-chen",
    name: "Michael D. Chen",
    title: "Partner",
    specialties: ["Civil Litigation", "Personal Injury"],
    bio: "Michael is a tenacious litigator who has recovered millions for his clients in personal injury and civil litigation cases. He is known for his meticulous preparation and courtroom presence.",
    education: "J.D., Columbia Law School",
    barAdmissions: ["Montana", "Arizona"],
    image: "/images/team/michael-chen.jpg",
  },
  {
    id: "patricia-morales",
    name: "Patricia N. Morales",
    title: "Partner",
    specialties: ["Real Estate Law", "Land Use"],
    bio: "Patricia specializes in real estate transactions and land use matters. Her deep understanding of property law has made her the go-to attorney for both residential and commercial real estate deals.",
    education: "J.D., Georgetown University",
    barAdmissions: ["Arizona"],
    image: "/images/team/patricia-morales.jpg",
  },
  {
    id: "david-harris",
    name: "David J. Harris",
    title: "Associate",
    specialties: ["Family Law", "Domestic Relations"],
    bio: "David approaches family law with empathy and determination. He helps clients navigate divorce, custody, and adoption proceedings with care and attention to detail.",
    education: "J.D., University of Montana",
    barAdmissions: ["Montana"],
    image: "/images/team/david-harris.jpg",
  },
  {
    id: "jessica-thompson",
    name: "Jessica A. Thompson",
    title: "Associate",
    specialties: ["Criminal Defense", "DUI Defense"],
    bio: "Jessica is a passionate advocate for the accused. With her experience as a former public defender, she brings a unique perspective and relentless dedication to every defense case.",
    education: "J.D., Arizona State University",
    barAdmissions: ["Montana", "Arizona"],
    image: "/images/team/jessica-thompson.jpg",
  },
  {
    id: "robert-kumar",
    name: "Robert S. Kumar",
    title: "Of Counsel",
    specialties: ["Business Law", "Compliance"],
    bio: "Robert provides strategic counsel on business compliance and regulatory matters. His background in corporate governance makes him an invaluable resource for businesses navigating complex regulatory landscapes.",
    education: "J.D., Stanford Law School",
    barAdmissions: ["Montana", "Arizona"],
    image: "/images/team/robert-kumar.jpg",
  },
];

export const testimonials = [
  {
    name: "Christine Alber",
    text: "Sterling & Associates handled our estate planning with exceptional care. They made a complex process feel simple and ensured our family's future is protected.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Ross Johnson",
    text: "After a car accident, Michael Chen fought tirelessly for my case. The settlement exceeded my expectations. I can't recommend them enough.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Talhia Freeman",
    text: "Professional, responsive, and truly caring. They guided us through a difficult real estate dispute and achieved an outstanding outcome.",
    rating: 5,
    source: "Avvo",
  },
  {
    name: "Mark Davidson",
    text: "James Sterling is a brilliant business attorney. He helped us structure our company merger seamlessly. His expertise saved us significant time and money.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Angela Torres",
    text: "Going through a divorce was the hardest thing I've faced. David Harris handled everything with sensitivity and got me a fair outcome for my children and me.",
    rating: 5,
    source: "Yelp",
  },
  {
    name: "Brian Whitfield",
    text: "Jessica Thompson defended me when I felt hopeless. Her dedication to my case was evident from day one. Forever grateful for her expertise.",
    rating: 5,
    source: "Martindale",
  },
];

export const caseResults = [
  {
    title: "Business Merger Success",
    category: "Business Law",
    result: "$4.2M deal closed",
    description: "Successfully negotiated and closed a complex multi-party merger for a local manufacturing company, preserving jobs and maximizing shareholder value.",
  },
  {
    title: "Estate Recovery",
    category: "Estate & Probate",
    result: "$1.8M recovered",
    description: "Resolved a contested probate matter, recovering $1.8M in assets that were improperly distributed, restoring the rightful heirs' inheritance.",
  },
  {
    title: "Personal Injury Settlement",
    category: "Civil Litigation",
    result: "$2.5M settlement",
    description: "Secured a $2.5M settlement for a client severely injured in a commercial vehicle accident, covering medical expenses and lost wages.",
  },
  {
    title: "Property Development Approval",
    category: "Real Estate Law",
    result: "Zoning approved",
    description: "Obtained zoning approval for a 50-unit residential development after navigating complex municipal regulations and community opposition.",
  },
  {
    title: "Child Custody Victory",
    category: "Family Law",
    result: "Full custody awarded",
    description: "Won full custody for a parent in a high-conflict case, ensuring the safety and stability of two young children.",
  },
  {
    title: "DUI Charges Dismissed",
    category: "Criminal Defense",
    result: "All charges dismissed",
    description: "Successfully challenged the traffic stop and field sobriety testing procedures, resulting in complete dismissal of all charges.",
  },
  {
    title: "Commercial Lease Dispute",
    category: "Real Estate Law",
    result: "$850K recovered",
    description: "Resolved a commercial lease dispute recovering $850K in damages for a tenant wrongfully evicted from their business premises.",
  },
  {
    title: "Corporate Compliance",
    category: "Business Law",
    result: "Full compliance achieved",
    description: "Guided a mid-size company through a complex regulatory compliance audit, avoiding potential penalties exceeding $500K.",
  },
];

export const faqs = [
  {
    question: "What areas of law does Sterling & Associates practice?",
    answer:
      "We practice in six core areas: Estate & Probate Law, Civil Litigation, Business Law, Real Estate Law, Family Law, and Criminal Defense. Our team of experienced attorneys covers a wide range of legal needs for individuals and businesses.",
  },
  {
    question: "Do you offer free consultations?",
    answer:
      "Yes! We offer free initial consultations for all practice areas. During your consultation, we'll discuss your legal situation, explain your options, and outline potential strategies. There's no obligation to retain our services.",
  },
  {
    question: "What are your office hours?",
    answer:
      "Our offices are open Monday through Friday, 8:00 AM to 5:00 PM. We also offer after-hours appointments by request for clients who cannot visit during regular business hours. Our AI chatbot is available 24/7 for general inquiries.",
  },
  {
    question: "How much do your legal services cost?",
    answer:
      "Our fees vary depending on the type and complexity of your case. We offer flexible fee structures including hourly rates, flat fees for certain services, and contingency arrangements for qualifying cases. We'll discuss fees transparently during your free consultation.",
  },
  {
    question: "How long will my case take?",
    answer:
      "Every legal matter is unique, and timelines can vary significantly. Simple matters like document preparation may take a few weeks, while complex litigation can take months or years. During your consultation, we'll provide an estimated timeline based on your specific situation.",
  },
  {
    question: "Do you handle cases outside of Montana and Arizona?",
    answer:
      "Our attorneys are licensed in Montana and Arizona. For matters in other states, we can work with local counsel through our professional network to ensure you receive quality representation regardless of jurisdiction.",
  },
  {
    question: "What should I bring to my initial consultation?",
    answer:
      "Bring any documents related to your legal matter, such as contracts, court papers, correspondence, police reports, or medical records. Also bring a list of questions you'd like to ask. The more information you provide, the better we can assess your situation.",
  },
  {
    question: "Can I communicate with my attorney after hours?",
    answer:
      "Yes. While our office hours are Monday-Friday 8-5, we have a 24/7 AI chatbot for general questions. For urgent matters, your attorney will provide their direct contact information. We also send appointment reminders so you never miss a scheduled meeting.",
  },
  {
    question: "What is the attorney-client privilege?",
    answer:
      "Attorney-client privilege protects the confidentiality of communications between you and your lawyer. This means anything you share with us during legal consultation cannot be disclosed without your permission. This privilege encourages open and honest communication.",
  },
  {
    question: "Do you offer payment plans?",
    answer:
      "Yes, we understand that legal fees can be a concern. We offer flexible payment plans for many types of cases. We'll work with you to find an arrangement that fits your budget while ensuring you receive the legal representation you need.",
  },
];

export const chatbotResponses: Record<string, string> = {
  greeting:
    "Hello! I'm the Sterling & Associates virtual assistant. I can help you with information about our services, office hours, and more. How can I assist you today?",
  hours:
    "Our offices are open Monday through Friday, 8:00 AM to 5:00 PM. Would you like to schedule a consultation?",
  services:
    "We offer legal services in Estate & Probate Law, Civil Litigation, Business Law, Real Estate Law, Family Law, and Criminal Defense. Which area interests you?",
  consultation:
    "We'd love to help! You can book a free consultation by visiting our Contact page, calling us at (555) 203-9303, or I can collect your information right now. What would you prefer?",
  location:
    "We have two offices:\n\n**Montana:** 2425 West Central Avenue, Suite 200, Missoula, MT 59801\n**Arizona:** 15331 W. Bell Rd, Suite 322, Surprise, AZ 85374",
  fees: "Our fees vary by case type and complexity. We offer flexible fee structures including hourly rates, flat fees, and contingency arrangements. A free consultation will help us give you a clear cost estimate.",
  default:
    "I'd be happy to help with that. For detailed legal questions, I recommend scheduling a free consultation with one of our attorneys. Would you like me to help you book one?",
};

export const stats = [
  { value: "30+", label: "Years of Combined Experience" },
  { value: "1000+", label: "Clients Served" },
  { value: "$10M+", label: "Cases Resolved" },
  { value: "95%", label: "Success Rate" },
];
