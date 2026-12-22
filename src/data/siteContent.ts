import { clientConfig } from '../clientConfig';

export const SITE_MEDIA = {
  heroSuite: '/src/assets/images/hero_dental_suite_1797948019022.jpg',
  missionPatient: '/src/assets/images/dental_pro_patient_1797948020409.jpg',
};

export interface FacilityImage {
  id: number;
  label: string;
  src: string;
  caption: string;
}

export const FACILITY_GALLERY: FacilityImage[] = [
  {
    id: 1,
    label: 'Dental facility 1',
    src: '/src/assets/images/facility_chair_one_1797948021425.jpg',
    caption: 'Modern Dental Treatment Suite',
  },
  {
    id: 2,
    label: 'Dental facility 2',
    src: '/src/assets/images/facility_xray_diag_1797948020645.jpg',
    caption: 'Digital Panoramic & CBCT Diagnostics',
  },
  {
    id: 3,
    label: 'Dental facility 3',
    src: '/src/assets/images/facility_sterilization_1797948020494.jpg',
    caption: 'Hospital-Grade Sterilization Room',
  },
  {
    id: 4,
    label: 'Dental facility 4',
    src: '/src/assets/images/facility_lounge_1797948021233.jpg',
    caption: 'Calm Patient Waiting Lounge',
  },
  {
    id: 5,
    label: 'Dental facility 5',
    src: '/assets/aistudio/g1_87803c7a.jpeg',
    caption: 'Sunlit Reception Desk',
  },
  {
    id: 6,
    label: 'Dental facility 6',
    src: '/assets/aistudio/g2_deebab10.jpeg',
    caption: 'Dedicated Treatment Bay Corridor',
  },
  {
    id: 7,
    label: 'Dental facility 7',
    src: '/assets/aistudio/g3_2ec226a5.jpeg',
    caption: 'Clinic Entrance & Mezzanine Level',
  },
];

export const CORE_VALUES = [
  {
    title: 'Integrity and Transparency',
    subtitle: 'Trust starts with honesty in every step of your care.',
    body: 'We uphold integrity in our practice, providing clear, honest assessments and transparent pricing so you always know what to expect.',
  },
  {
    title: 'Confidentiality and Respect',
    subtitle: 'Your privacy and comfort are always protected.',
    body: 'We ensure strict confidentiality of your records and treat every patient with the utmost respect and compassionate care.',
  },
  {
    title: 'Professionalism and Innovation',
    subtitle: 'Modern care delivered by expert hands.',
    body: 'Our team maintains the highest standards of professionalism, blending our expertise with the latest innovations in modern dentistry.',
  },
];

export interface HomeServiceCard {
  emoji: string;
  title: string;
  description: string;
  linkService: string;
}

export const HOME_SERVICES: HomeServiceCard[] = [
  {
    emoji: '🦷',
    title: 'Preventive Dentistry',
    description:
      'Regular checkups, cleanings, and oral health education to keep your smile healthy and prevent dental issues before they start.',
    linkService: 'Preventive Dentistry',
  },
  {
    emoji: '⚕️',
    title: 'Restorative Dentistry',
    description:
      "Fillings, crowns, bridges, and dental implants to restore your teeth's function and appearance with natural-looking results.",
    linkService: 'Restorative Dentistry',
  },
  {
    emoji: '✨',
    title: 'Cosmetic Dentistry',
    description:
      "Teeth whitening, veneers, and smile makeovers designed to give you the confident, radiant smile you've always wanted.",
    linkService: 'Consultation',
  },
  {
    emoji: '👶',
    title: 'Pediatric Dentistry',
    description:
      'Specialized, gentle care for children that makes dental visits fun and builds lifelong healthy habits from the first tooth.',
    linkService: 'Pediatric Dentistry',
  },
  {
    emoji: '🦷',
    title: 'Orthodontics',
    description:
      'Braces and alignment solutions to straighten teeth and correct bite issues for improved oral health and aesthetics.',
    linkService: 'Orthodontics',
  },
  {
    emoji: '🚨',
    title: 'Emergency Dental Care',
    description:
      'Prompt treatment for dental emergencies including severe pain, broken teeth, and urgent oral health concerns.',
    linkService: 'Oral Surgery / Oral Medicine',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Experienced Dental Professionals',
    description:
      'Our team of qualified dentists brings years of expertise in modern dentistry, continuously updating their skills with the latest techniques and technologies.',
  },
  {
    title: 'State-of-the-Art Equipment',
    description:
      'We invest in cutting-edge dental technology including digital X-rays, intraoral cameras, and advanced sterilization systems for precise, safe treatments.',
  },
  {
    title: 'Patient-Centered Approach',
    description:
      'Every treatment plan is customized to your unique needs, preferences, and budget. We listen, explain clearly, and involve you in all decisions.',
  },
  {
    title: 'Comfortable Environment',
    description:
      'Our modern clinic is designed to reduce dental anxiety with comfortable seating, calming décor, and amenities that make you feel at home.',
  },
  {
    title: 'Flexible Scheduling',
    description:
      'We offer convenient appointment times including early mornings, evenings, and Sundays to fit your busy lifestyle.',
  },
  {
    title: 'Insurance Partnerships',
    description:
      'We work with major insurance providers to maximize your benefits and offer transparent pricing for all procedures.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How often should I visit the dentist?',
    answer:
      'We recommend dental checkups and cleanings every six months for most patients. However, some individuals with specific dental conditions may need more frequent visits. Regular visits help catch problems early and maintain optimal oral health.',
  },
  {
    question: 'Do you accept dental insurance?',
    answer:
      'Yes! We partner with EDEN CARE and other major insurance providers in Rwanda. Our team will help you understand your coverage and maximize your benefits. We also offer flexible payment options for those without insurance.',
  },
  {
    question: 'Is dental treatment safe during pregnancy?',
    answer:
      "Yes, routine dental care is safe and important during pregnancy. The second trimester is ideal for elective procedures. We take special precautions and work with your obstetrician to ensure both your safety and your baby's health.",
  },
  {
    question: 'How can I overcome dental anxiety?',
    answer:
      'We specialize in anxiety-free dentistry! Our friendly team creates a calming environment, explains every step, and offers sedation options when needed. Many anxious patients find our gentle approach transforms their dental experience.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept cash, mobile money (MTN Mobile Money, Airtel Money), bank transfers, and all major credit/debit cards. We also work with insurance providers and offer payment plans for extensive treatments.',
  },
];

export interface DetailedService {
  number: number;
  title: string;
  description: string;
  bullets: string[];
}

export const DETAILED_SERVICES: DetailedService[] = [
  {
    number: 1,
    title: 'Consultation',
    description:
      'Comprehensive dental examinations and personalized treatment planning for your optimal oral health.',
    bullets: [
      'Thorough oral examination',
      'Digital X-rays and diagnostics',
      'Personalized treatment plan',
      'Expert recommendations',
    ],
  },
  {
    number: 2,
    title: 'Oral Health Education',
    description:
      'Expert guidance on proper dental hygiene techniques, preventive care, and maintaining healthy teeth for life.',
    bullets: [
      'Proper brushing techniques',
      'Flossing demonstrations',
      'Nutrition counseling',
      'Preventive care tips',
    ],
  },
  {
    number: 3,
    title: 'Pediatric Dentistry',
    description:
      'Specialized dental care for children in a friendly, comfortable environment that makes visits enjoyable.',
    bullets: [
      'Child-friendly environment',
      'Gentle, caring approach',
      'Early cavity prevention',
      'Growth monitoring',
    ],
  },
  {
    number: 4,
    title: 'Preventive Dentistry',
    description:
      'Regular cleanings, fluoride treatments, and sealants to prevent cavities and maintain oral health.',
    bullets: [
      'Professional cleanings',
      'Fluoride treatments',
      'Dental sealants',
      'Cavity prevention',
    ],
  },
  {
    number: 5,
    title: 'Restorative Dentistry',
    description:
      'Professional fillings, crowns, and bridges to restore damaged teeth and bring back your confident smile.',
    bullets: [
      'Tooth-colored fillings',
      'Dental crowns',
      'Bridges and inlays',
      'Natural-looking results',
    ],
  },
  {
    number: 6,
    title: 'Oral Surgery / Oral Medicine',
    description:
      'Safe tooth extractions, wisdom teeth removal, and treatment of oral diseases with expert surgical care.',
    bullets: [
      'Wisdom tooth extraction',
      'Surgical procedures',
      'Pain management',
      'Fast recovery protocols',
    ],
  },
  {
    number: 7,
    title: 'Orthodontics',
    description:
      'Braces and alignment solutions to straighten teeth and create the perfect, beautiful smile you deserve.',
    bullets: [
      'Traditional braces',
      'Clear aligners',
      'Bite correction',
      'Aesthetic solutions',
    ],
  },
  {
    number: 8,
    title: 'Prosthodontics',
    description:
      'Dentures, implants, and prosthetic solutions to replace missing teeth and restore full functionality.',
    bullets: [
      'Dental implants',
      'Complete dentures',
      'Partial dentures',
      'Custom prosthetics',
    ],
  },
  {
    number: 9,
    title: 'Periodontics',
    description:
      'Treatment of gum disease and care for the supporting structures that keep your teeth healthy and strong.',
    bullets: [
      'Gum disease treatment',
      'Deep cleaning procedures',
      'Tissue regeneration',
      'Maintenance programs',
    ],
  },
];

export interface BlogArticle {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  summary: string;
  paragraphs: string[];
  takeaways: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'six-month-checkups',
    title: 'Why Every Six-Month Dental Checkup Protects More Than Your Smile',
    date: 'December 12, 2026',
    readTime: '4 min read',
    category: 'Preventive Care',
    image: FACILITY_GALLERY[0].src,
    summary:
      'Early detection saves time, discomfort, and treatment costs. Learn what happens during a routine visit and how cleanings keep gums strong.',
    paragraphs: [
      `At ${clientConfig.clinicFullName}, most dental concerns we treat—from small cavities to early gum inflammation—begin silently without noticeable pain. Scheduling a routine examination every six months gives your dentist the chance to identify subtle enamel changes long before they become urgent.`,
      'During your visit, our team gently removes hardened tartar (calculus) that daily brushing cannot reach, polishes away surface stains, and evaluates gum pockets for early signs of gingivitis. When appropriate, low-radiation digital X-rays give a clear view between teeth and beneath the gumline.',
      'Beyond your teeth, regular oral checkups support overall health. Healthy gums lower chronic inflammation and help you eat, speak, and sleep comfortably all year round.',
    ],
    takeaways: [
      'Brush twice daily for two full minutes using fluoride toothpaste.',
      'Floss gently once per day to disrupt plaque between teeth.',
      'Book your next cleaning before leaving reception to stay on schedule.',
    ],
  },
  {
    id: 'anxiety-free-visits',
    title: 'Practical Ways to Feel Calm Before and During a Dental Appointment',
    date: 'November 28, 2026',
    readTime: '5 min read',
    category: 'Patient Comfort',
    image: SITE_MEDIA.missionPatient,
    summary:
      'Dental nervousness is far more common than most people realize. Here is how modern communication and gentle care make every visit easier.',
    paragraphs: [
      'If you feel tense when booking a dental appointment, you are not alone. Past uncomfortable experiences or unfamiliar sounds can make even a simple checkup feel intimidating.',
      'The most effective step is letting our team know ahead of time. We walk you through each step in plain language, establish a simple hand-raise signal so you can pause anytime, and ensure local numbing is completely effective before starting any restorative work.',
      'Morning appointments, unhurried scheduling, and a calm clinical space also help reduce anticipatory stress so you leave feeling confident about future visits.',
    ],
    takeaways: [
      'Share any sensitivity or past discomfort when booking your slot.',
      'Agree on a quick pause signal with your dentist before treatment begins.',
      'Ask questions—understanding every tool removes fear of the unknown.',
    ],
  },
  {
    id: 'digital-diagnostics',
    title: 'How Digital X-Rays Improve Accuracy and Treatment Planning',
    date: 'November 14, 2026',
    readTime: '4 min read',
    category: 'Technology',
    image: FACILITY_GALLERY[1].src,
    summary:
      'Crisp chairside imaging means significantly less radiation, instant results, and treatment decisions you can actually see and understand.',
    paragraphs: [
      'Modern diagnostic imaging has transformed routine dentistry. Instead of waiting for film processing, digital sensors capture high-resolution scans in seconds and display them immediately on our treatment room monitor.',
      'Because the images are sharp and zoomable, your dentist can walk you through the exact location of a hairline fracture, impacted wisdom tooth, or deep cavity—helping you make informed decisions with total transparency.',
      'Combined with strict hospital-grade sterilization protocols, digital diagnostics make appointments faster, safer, and far more predictable.',
    ],
    takeaways: [
      'Digital scans expose patients to far less radiation than traditional film.',
      'Visualizing your own X-ray makes treatment options easier to compare.',
      'Baseline scans help track gum and bone health accurately over time.',
    ],
  },
  {
    id: 'kids-first-visit',
    title: 'Preparing Your Child for a Positive First Dental Visit',
    date: 'October 30, 2026',
    readTime: '3 min read',
    category: 'Pediatric Dentistry',
    image: FACILITY_GALLERY[3].src,
    summary:
      'Simple habits at home and a cheerful introduction to the dentist chair build lifelong confidence in caring for growing teeth.',
    paragraphs: [
      'Pediatric dentists generally recommend a child’s first checkup around their first birthday or within six months of the first tooth erupting. Early visits are short, gentle, and focused on getting comfortable with the clinic environment.',
      'At home, keep explanations upbeat and simple—talk about “counting teeth” and “keeping smiles strong” rather than words that sound scary. Practicing opening wide with a toothbrush in front of the mirror turns the appointment into a familiar routine.',
      'Preventive sealants and fluoride guidance protect newly erupted molars during the years when kids are still mastering thorough brushing.',
    ],
    takeaways: [
      'Schedule children’s visits when they are well-rested and fed.',
      'Avoid passing on personal fears or dramatic stories about dental visits.',
      'Celebrate the appointment afterward with praise or a favorite activity.',
    ],
  },
  {
    id: 'dental-emergencies',
    title: 'What to Do Immediately When a Toothache or Dental Injury Strikes',
    date: 'October 16, 2026',
    readTime: '4 min read',
    category: 'Emergency Care',
    image: FACILITY_GALLERY[2].src,
    summary:
      'Knowing the calm first steps for a broken tooth, sudden swelling, or persistent pain helps protect your tooth until you reach our clinic.',
    paragraphs: [
      'Dental emergencies rarely happen at convenient moments. Whether you crack a tooth on hard food or wake up with throbbing pain overnight, quick and calm action helps preserve the tooth and relieve discomfort.',
      'For a knocked-out permanent tooth, hold it gently by the crown (never the root), rinse briefly if soiled without scrubbing, and place it in milk or clean saline while coming straight to our clinic. For facial swelling or sudden severe pain, apply a cold compress to the outside of the cheek.',
      `Contact ${clientConfig.clinicFullName} immediately by phone or WhatsApp so our team can prepare for your arrival and guide your next steps safely.`,
    ],
    takeaways: [
      'Never place aspirin directly against painful gums or teeth.',
      'Save any broken tooth fragments in a clean container to bring with you.',
      'Seek prompt care for swelling, fever, or uncontrolled bleeding.',
    ],
  },
  {
    id: 'orthodontics-guide',
    title: 'Traditional Braces vs. Clear Aligners: Choosing the Right Fit',
    date: 'September 29, 2026',
    readTime: '5 min read',
    category: 'Orthodontics',
    image: FACILITY_GALLERY[4].src,
    summary:
      'Straightening teeth improves both confidence and long-term bite health. Compare how braces and clear aligners work for teens and adults.',
    paragraphs: [
      'Crowded teeth, spacing, and bite imbalances do more than affect smile aesthetics—they can make brushing difficult and create uneven chewing wear over decades.',
      'Traditional braces remain a remarkably reliable, versatile choice for complex alignment movements and growing teens. Clear aligners offer a discreet, removable option favored by many adults who can wear trays consistently 20–22 hours daily.',
      'During your orthodontic consultation, we examine your bite, discuss lifestyle preferences, and map out a realistic timeline and payment plan before you commit.',
    ],
    takeaways: [
      'Both options achieve lasting results when paired with consistent retainers.',
      'Good daily hygiene matters even more during orthodontic treatment.',
      'An in-person exam determines which system fits your specific bite best.',
    ],
  },
];
