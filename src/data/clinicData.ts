export const CLINIC_INFO = {
  name: 'Unique Dental Clinic',
  tagline: 'Your Smile, Our Passion!',
  address: 'KN 102 St, Kigali, Rwanda',
  city: 'Kigali, Rwanda',
  phoneDisplay: '+250 784 491 494',
  phoneHref: 'tel:+250784491494',
  whatsappNumber: '250784491494',
  hoursShort: 'Open 24 Hours · Mon – Sun',
  hoursDetail: '24/7 Emergency & Routine Dental Care',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=KN%20102%20St,%20Kigali,%20Rwanda&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=KN+102+St,+Kigali,+Rwanda',
  logoSrc: '/assets/aistudio/logo_47698d41.jpeg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type ServiceIconName =
  | 'siren'
  | 'sparkles'
  | 'sun'
  | 'smile'
  | 'shield'
  | 'heart';

export interface DentalService {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  careNote: string;
  icon: ServiceIconName;
  whatsappMessage: string;
  ctaLabel: string;
  isEmergency?: boolean;
}

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'emergency-care',
    index: '01',
    title: '24/7 Emergency Dental Care',
    subtitle: 'Immediate pain relief · Day or night',
    description:
      'Severe toothache, facial swelling, knocked-out or broken tooth, lost fillings, or dental bleeding. An emergency dentist is on call every hour of the week.',
    careNote: 'Priority walk-in & on-call care',
    icon: 'siren',
    whatsappMessage:
      'Hello Unique Dental Clinic, I need urgent 24/7 emergency dental care. Please advise on the earliest available time to come in.',
    ctaLabel: 'Request Emergency Help',
    isEmergency: true,
  },
  {
    id: 'checkups-cleaning',
    index: '02',
    title: 'Routine Checkups & Teeth Cleaning',
    subtitle: 'Prevention · Scaling & polishing',
    description:
      'Thorough oral exams, gentle ultrasonic scaling to remove plaque and tartar, stain polishing, and clear guidance to keep your gums healthy long term.',
    careNote: 'Approx. 40 minutes · Pain-free',
    icon: 'sparkles',
    whatsappMessage:
      'Hello Unique Dental Clinic, I would like to book a routine dental checkup and gentle teeth cleaning. What slots are available?',
    ctaLabel: 'Ask / Book on WhatsApp',
  },
  {
    id: 'whitening-cosmetic',
    index: '03',
    title: 'Teeth Whitening & Cosmetic Smile Care',
    subtitle: 'Enamel-safe brightening & veneers',
    description:
      'Brighten stained or dull teeth safely with clinic-grade whitening tailored to reduce sensitivity, plus subtle bonding and natural-looking smile makeovers.',
    careNote: 'Visible results in one visit',
    icon: 'sun',
    whatsappMessage:
      'Hello Unique Dental Clinic, I am interested in teeth whitening and cosmetic smile care. Could you share pricing and available times?',
    ctaLabel: 'Ask / Book on WhatsApp',
  },
  {
    id: 'braces-orthodontics',
    index: '04',
    title: 'Braces & Orthodontics',
    subtitle: 'Teens & adults · Bite alignment',
    description:
      'Customized alignment plans for crowded, gapped, or misaligned teeth. Clear progress check-ins, comfortable adjustments, and long-lasting retainer care.',
    careNote: 'Consultation & flexible plans',
    icon: 'smile',
    whatsappMessage:
      'Hello Unique Dental Clinic, I would like to inquire about braces and orthodontic consultation for teeth alignment.',
    ctaLabel: 'Ask / Book on WhatsApp',
  },
  {
    id: 'restorative-care',
    index: '05',
    title: 'Fillings, Root Canals & Extractions',
    subtitle: 'Gentle restorative dentistry',
    description:
      'Tooth-colored composite fillings, calm root canal therapy to save natural teeth, painless extractions, crowns, and bridges using modern sterilization.',
    careNote: 'Local numbing for comfort',
    icon: 'shield',
    whatsappMessage:
      'Hello Unique Dental Clinic, I need information about fillings, root canal treatment, or an extraction. Please help me book an exam.',
    ctaLabel: 'Ask / Book on WhatsApp',
  },
  {
    id: 'pediatric-family',
    index: '06',
    title: 'Pediatric & Family Dentistry',
    subtitle: 'Toddlers, children & parents',
    description:
      'Patient, reassuring dental visits designed to help children feel safe in the chair—covering gentle checkups, fluoride protection, sealants, and cavity care.',
    careNote: 'Warm, kid-friendly approach',
    icon: 'heart',
    whatsappMessage:
      'Hello Unique Dental Clinic, I would like to book a family or pediatric dental visit for my child. What times work best?',
    ctaLabel: 'Ask / Book on WhatsApp',
  },
];

export interface BookingStep {
  number: string;
  title: string;
  description: string;
  meta: string;
}

export const BOOKING_STEPS: BookingStep[] = [
  {
    number: '01',
    title: 'Message us on WhatsApp anytime',
    description:
      'Send a quick note about your tooth concern, routine cleaning, or urgent pain—day, night, or weekends. No long phone queues.',
    meta: '24/7 response desk',
  },
  {
    number: '02',
    title: 'Confirm your slot & insurance in minutes',
    description:
      'Share your preferred time and medical insurance card photo. Our team confirms coverage details and transparent pricing before you leave home.',
    meta: 'Clear upfront estimate',
  },
  {
    number: '03',
    title: 'Visit our KN 102 St clinic with zero waiting',
    description:
      'Arrive at your confirmed time to a calm, freshly sterilized treatment room where your dentist is ready to welcome you.',
    meta: 'KN 102 St, Kigali',
  },
];

export interface ClinicPhoto {
  src: string;
  alt: string;
  caption: string;
  detail: string;
}

export const CLINIC_GALLERY: ClinicPhoto[] = [
  {
    src: '/assets/aistudio/g1_87803c7a.jpeg',
    alt: 'Bright sunlit reception desk at Unique Dental Clinic overlooking Kigali hills',
    caption: 'Calm Reception Desk',
    detail: 'Natural daylight and welcoming check-in overlooking Kigali.',
  },
  {
    src: '/assets/aistudio/g2_deebab10.jpeg',
    alt: 'Unique Dental Clinic upper level treatment bay corridor on KN 102 St',
    caption: 'Dedicated Treatment Bays',
    detail: 'Clear pathways to restorative, orthodontic, and surgical rooms.',
  },
  {
    src: '/assets/aistudio/g3_2ec226a5.jpeg',
    alt: 'Entrance balcony floor of Unique Dental Clinic in Kigali',
    caption: 'Easy Mezzanine Access',
    detail: 'Clean, airy clinic wing located conveniently on KN 102 St.',
  },
];

export const PAYMENT_OPTIONS = [
  {
    id: 'insurance',
    name: 'Medical Insurance Verification',
    summary: 'Send a photo of your insurance card on WhatsApp so we confirm your coverage before you visit.',
    prefill:
      'Hello Unique Dental Clinic, I would like to verify if my medical insurance is accepted and check my coverage.',
  },
  {
    id: 'mtn-momo',
    name: 'MTN MoMo',
    summary: 'Fast, contactless mobile money payments right at reception after your appointment.',
    prefill:
      'Hello Unique Dental Clinic, I plan to pay with MTN MoMo. Could you confirm pricing for my visit?',
  },
  {
    id: 'airtel-money',
    name: 'Airtel Money',
    summary: 'Instant Airtel Money acceptance for both routine appointments and emergency visits.',
    prefill:
      'Hello Unique Dental Clinic, I plan to pay with Airtel Money. Could you help me book an appointment?',
  },
  {
    id: 'card',
    name: 'Debit & Credit Cards',
    summary: 'Tap or chip payment accepted for Visa and Mastercard, with itemized receipts provided.',
    prefill:
      'Hello Unique Dental Clinic, I would like to book a visit and pay by card. What times are open?',
  },
];

export const INSURANCE_NOTES = [
  'Pre-visit verification directly on WhatsApp',
  'Clear explanation of co-pays and uncovered items',
  'Detailed clinical receipts for reimbursement claims',
  'No hidden emergency night-time surprise fees',
];

export interface QuickBotQuestion {
  id: string;
  label: string;
  prompt: string;
  reply: string;
  whatsappDraft: string;
  isUrgent?: boolean;
}

export const QUICK_BOT_QUESTIONS: QuickBotQuestion[] = [
  {
    id: 'emergency',
    label: '24/7 Emergency Toothache',
    prompt: 'I have an urgent toothache / dental emergency.',
    reply:
      'We are open 24/7 with an emergency dentist on call on KN 102 St, Kigali. For severe pain, swelling, or a broken tooth, tap below to send your symptoms on WhatsApp or call +250 784 491 494 so we prepare your room immediately.',
    whatsappDraft:
      'URGENT: I have a severe toothache / dental emergency and need to see the on-call dentist at Unique Dental Clinic as soon as possible.',
    isUrgent: true,
  },
  {
    id: 'cleaning',
    label: 'Cleaning & Whitening',
    prompt: 'I want to ask about teeth cleaning and whitening.',
    reply:
      'Our gentle ultrasonic cleaning & polishing takes about 40 minutes and removes plaque without pain. Clinic-grade teeth whitening can be paired with your exam or scheduled separately. Message us your preferred day to lock in a slot.',
    whatsappDraft:
      'Hello Unique Dental Clinic, I would like to book a gentle teeth cleaning and ask about whitening pricing.',
  },
  {
    id: 'braces',
    label: 'Braces & Orthodontics',
    prompt: 'How do braces and orthodontic consultations work?',
    reply:
      'We offer orthodontic alignment for both teens and adults. Your first visit includes an exam, clear timeline overview, and transparent payment schedule. Send us a WhatsApp note to book your consultation.',
    whatsappDraft:
      'Hello Unique Dental Clinic, I would like to book a braces and orthodontics consultation.',
  },
  {
    id: 'insurance',
    label: 'Accepted Insurances',
    prompt: 'Which medical insurances and payments do you accept?',
    reply:
      'Share a clear photo of your medical insurance card on WhatsApp before coming in—our front desk will confirm eligibility and any co-pay within minutes. We also accept MTN MoMo, Airtel Money, and Visa/Mastercard.',
    whatsappDraft:
      'Hello Unique Dental Clinic, I would like to check if my medical insurance is accepted before my appointment.',
  },
];

export interface BotReplyResult {
  reply: string;
  whatsappDraft: string;
  isUrgent?: boolean;
}

export function getAutomatedBotReply(input: string): BotReplyResult {
  const q = input.trim().toLowerCase();

  if (
    /toothache|pain|swell|swollen|bleed|blood|broken|crack|knocked|urgent|emergency|night|24|hurt|abscess|infection|pus|throbbing/.test(
      q,
    )
  ) {
    return {
      reply:
        'I am sorry you are in discomfort. Our emergency dentist is on call 24/7 at KN 102 St, Kigali. Please avoid chewing on that side, rinse gently with warm salt water if bleeding is minimal, and tap below or call +250 784 491 494 so we can see you right away.',
      whatsappDraft: `URGENT Dental Care Request: "${input.trim()}" — Please confirm how soon I can come in to Unique Dental Clinic.`,
      isUrgent: true,
    };
  }

  if (
    /clean|scale|scaling|polish|tartar|plaque|checkup|check-up|exam|hygiene|gum|bad breath|whiten|bright|stain|cosmetic|veneer/.test(
      q,
    )
  ) {
    return {
      reply:
        'Gentle scaling, polishing, and routine exams take about 40 minutes and are designed to be completely pain-free. Teeth whitening is enamel-safe and tailored to minimize sensitivity. Share your preferred day on WhatsApp to confirm your slot.',
      whatsappDraft: `Hello Unique Dental Clinic, I am inquiring about: "${input.trim()}". Please share available times and pricing.`,
    };
  }

  if (/brace|ortho|align|crooked|gap|retainer|wire|bracket|overbite/.test(q)) {
    return {
      reply:
        'We provide braces and orthodontic care for teens and adults. During your consultation, our dentist assesses your bite, explains the expected duration, and outlines transparent installment options. Tap below to reserve a consultation.',
      whatsappDraft: `Hello Unique Dental Clinic, I would like to ask about braces/orthodontics: "${input.trim()}".`,
    };
  }

  if (
    /fill|cavity|decay|hole|root canal|extract|remove|wisdom|crown|bridge|implant|denture|missing/.test(
      q,
    )
  ) {
    return {
      reply:
        'We perform tooth-colored fillings, calm root canals, painless extractions, crowns, bridges, and dentures with effective local numbing and strict sterilization. Message our desk on WhatsApp so our dentist can advise the right exam.',
      whatsappDraft: `Hello Unique Dental Clinic, I would like to book an exam regarding: "${input.trim()}".`,
    };
  }

  if (
    /kid|child|baby|son|daughter|toddler|pediatric|family|school|milk tooth/.test(
      q,
    )
  ) {
    return {
      reply:
        'Children are always welcome at Unique Dental Clinic. We use a calm, patient pace for kids’ cleanings, sealants, fluoride protection, and cavity care so dental visits feel positive from day one.',
      whatsappDraft: `Hello Unique Dental Clinic, I would like to book a pediatric / family visit: "${input.trim()}".`,
    };
  }

  if (
    /insur|cover|rssb|mmi|radiant|britam|sanlam|soras|prime|uap|eden|axa|card|momo|mtn|airtel|pay|payment|price|cost|how much|fee|rate/.test(
      q,
    )
  ) {
    return {
      reply:
        'We keep pricing transparent and verify medical insurance coverage on WhatsApp before you travel—just send a photo of your insurance card and what treatment you need. For self-pay, we accept MTN MoMo, Airtel Money, and debit/credit cards.',
      whatsappDraft: `Hello Unique Dental Clinic, I have a question about insurance / payment / pricing: "${input.trim()}".`,
    };
  }

  if (
    /where|location|address|map|direction|kn 102|kigali|hour|open|time|weekend|sunday|saturday|close|park/.test(
      q,
    )
  ) {
    return {
      reply:
        'You will find Unique Dental Clinic on KN 102 St, Kigali, Rwanda. We are open 24 hours a day, Monday through Sunday, for both scheduled visits and urgent dental care. Tap below for directions or to let us know you are on the way.',
      whatsappDraft: `Hello Unique Dental Clinic, could you share directions or confirm availability for: "${input.trim()}"?`,
    };
  }

  return {
    reply:
      'Thank you for reaching out to Unique Dental Clinic (KN 102 St, Kigali). Our care desk is available 24/7 on WhatsApp to confirm appointments, share exact pricing, and verify insurance coverage. Tap below to send your message directly to our team.',
    whatsappDraft: `Hello Unique Dental Clinic, ${input.trim()}`,
  };
}
