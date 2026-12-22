export type Language = 'en' | 'rw' | 'fr';

export const LANGUAGE_OPTIONS: { code: Language; label: string; nativeName: string }[] = [
  { code: 'en', label: 'EN', nativeName: 'English' },
  { code: 'rw', label: 'RW', nativeName: 'Ikinyarwanda' },
  { code: 'fr', label: 'FR', nativeName: 'Français' },
];

export type ServiceIconName =
  | 'siren'
  | 'sparkles'
  | 'sun'
  | 'smile'
  | 'shield'
  | 'heart';

export type BotCategory =
  | 'emergency'
  | 'cleaning'
  | 'braces'
  | 'restorative'
  | 'pediatric'
  | 'insurance'
  | 'location'
  | 'general';

export interface TranslatedService {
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

export interface TranslatedStep {
  number: string;
  title: string;
  description: string;
  meta: string;
}

export interface TranslatedPaymentOption {
  id: 'insurance' | 'mtn-momo' | 'airtel-money' | 'card';
  name: string;
  summary: string;
  prefill: string;
}

export interface TranslatedQuickQuestion {
  id: BotCategory;
  label: string;
  prompt: string;
  reply: string;
  whatsappDraft: string;
  isUrgent?: boolean;
}

export interface SiteTranslations {
  htmlTitle: string;
  tagline: string;
  hoursShort: string;
  hoursDetail: string;
  nav: {
    services: string;
    emergency: string;
    insurance: string;
    location: string;
    bookBtn: string;
    openMenu: string;
    closeMenu: string;
    homeAria: string;
    languageAria: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    metaPayment: string;
    whatsappGreeting: string;
  };
  highlights: {
    title: string;
    detail: string;
  }[];
  bot: {
    ariaLabel: string;
    subtitle: string;
    restartTitle: string;
    todayLabel: string;
    welcome: string;
    welcomeDraft: string;
    quickTitle: string;
    inputPlaceholder: string;
    inputLabel: string;
    sendLabel: string;
    typingText: string;
    continueBtn: string;
    callNowBtn: string;
    nowLabel: string;
    quickQuestions: TranslatedQuickQuestion[];
    replies: Record<
      BotCategory,
      {
        text: string;
        draftPrefix: string;
        isUrgent?: boolean;
      }
    >;
  };
  servicesSection: {
    kicker: string;
    heading: string;
    subtext: string;
    unsureLink: string;
    unsureWhatsapp: string;
    items: TranslatedService[];
    emergencyBand: {
      kicker: string;
      heading: string;
      body: string;
      callPrefix: string;
      whatsappBtn: string;
      whatsappMsg: string;
    };
  };
  bookingSection: {
    kicker: string;
    heading: string;
    cta: string;
    ctaMsg: string;
    steps: TranslatedStep[];
    galleryKicker: string;
    galleryHeading: string;
    galleryLink: string;
    viewPhotoPrefix: string;
    closePreview: string;
    galleryCaptions: {
      caption: string;
      detail: string;
      alt: string;
    }[];
  };
  insuranceSection: {
    kicker: string;
    heading: string;
    body: string;
    notes: string[];
    readyLabel: string;
    readyDesc: string;
    verifyBtn: string;
    options: TranslatedPaymentOption[];
  };
  locationSection: {
    kicker: string;
    heading: string;
    body: string;
    addressLabel: string;
    copyAddress: string;
    addressCopied: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    copyPhone: string;
    phoneCopied: string;
    whatsappBtn: string;
    whatsappMsg: string;
    callBtn: string;
    mapTitle: string;
    openMaps: string;
  };
  footer: {
    description: string;
    clinicTitle: string;
    visitTitle: string;
    chatBtn: string;
    chatMsg: string;
    rights: string;
    bottomLine: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  en: {
    htmlTitle: 'Unique Dental Clinic — 24/7 Dental Care in Kigali, Rwanda',
    tagline: 'Your Smile, Our Passion!',
    hoursShort: 'Open 24 Hours · Mon – Sun',
    hoursDetail: '24/7 Emergency & Routine Dental Care',
    nav: {
      services: 'Services',
      emergency: '24/7 Emergency',
      insurance: 'Insurance',
      location: 'Location',
      bookBtn: 'Book on WhatsApp',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      homeAria: 'Unique Dental Clinic Home',
      languageAria: 'Select language',
    },
    hero: {
      headline: 'Gentle, 24/7 Dental & Emergency Care on KN 102 St',
      subheadline:
        'Painless teeth cleanings, braces, natural-looking whitening, and round-the-clock emergency toothache relief in Kigali—booked directly on WhatsApp in minutes.',
      primaryCta: 'Book Appointment on WhatsApp',
      secondaryCta: '24/7 Emergency Call',
      metaPayment: 'Insurance & MoMo accepted',
      whatsappGreeting:
        'Hello Unique Dental Clinic, I would like to book an appointment on KN 102 St.',
    },
    highlights: [
      {
        title: '24/7 Emergency On Call',
        detail: 'Open every day, including nights & weekends',
      },
      {
        title: 'Gentle, Pain-Free Care',
        detail: 'Calm dentists & thorough local numbing',
      },
      {
        title: 'Modern Sterilization',
        detail: 'Freshly sanitized instruments every visit',
      },
      {
        title: 'Transparent Pricing',
        detail: 'Insurance checks, MoMo & card welcome',
      },
    ],
    bot: {
      ariaLabel: 'Unique Dental Clinic 24/7 WhatsApp Booking Assistant',
      subtitle: '24/7 Booking Desk · Instant reply',
      restartTitle: 'Restart conversation',
      todayLabel: 'Today · WhatsApp Booking Preview',
      welcome:
        'Welcome to Unique Dental Clinic on KN 102 St, Kigali. Tap a quick question below or describe your tooth concern for an instant booking guide.',
      welcomeDraft:
        'Hello Unique Dental Clinic, I would like to book an appointment or ask a quick question.',
      quickTitle: 'Quick questions',
      inputPlaceholder: 'Ask about pain, braces, cleaning, or insurance…',
      inputLabel: 'Type your dental question or symptom',
      sendLabel: 'Send message',
      typingText: 'Preparing your response…',
      continueBtn: 'Continue on WhatsApp',
      callNowBtn: 'Call now',
      nowLabel: 'Now',
      quickQuestions: [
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
      ],
      replies: {
        emergency: {
          text: 'I am sorry you are in discomfort. Our emergency dentist is on call 24/7 at KN 102 St, Kigali. Please avoid chewing on that side, rinse gently with warm salt water if bleeding is minimal, and tap below or call +250 784 491 494 so we can see you right away.',
          draftPrefix: 'URGENT Dental Care Request: ',
          isUrgent: true,
        },
        cleaning: {
          text: 'Gentle scaling, polishing, and routine exams take about 40 minutes and are designed to be completely pain-free. Teeth whitening is enamel-safe and tailored to minimize sensitivity. Share your preferred day on WhatsApp to confirm your slot.',
          draftPrefix: 'Hello Unique Dental Clinic, I am inquiring about: ',
        },
        braces: {
          text: 'We provide braces and orthodontic care for teens and adults. During your consultation, our dentist assesses your bite, explains the expected duration, and outlines transparent installment options. Tap below to reserve a consultation.',
          draftPrefix: 'Hello Unique Dental Clinic, I would like to ask about braces/orthodontics: ',
        },
        restorative: {
          text: 'We perform tooth-colored fillings, calm root canals, painless extractions, crowns, bridges, and dentures with effective local numbing and strict sterilization. Message our desk on WhatsApp so our dentist can advise the right exam.',
          draftPrefix: 'Hello Unique Dental Clinic, I would like to book an exam regarding: ',
        },
        pediatric: {
          text: 'Children are always welcome at Unique Dental Clinic. We use a calm, patient pace for kids’ cleanings, sealants, fluoride protection, and cavity care so dental visits feel positive from day one.',
          draftPrefix: 'Hello Unique Dental Clinic, I would like to book a pediatric / family visit: ',
        },
        insurance: {
          text: 'We keep pricing transparent and verify medical insurance coverage on WhatsApp before you travel—just send a photo of your insurance card and what treatment you need. For self-pay, we accept MTN MoMo, Airtel Money, and debit/credit cards.',
          draftPrefix: 'Hello Unique Dental Clinic, I have a question about insurance / payment / pricing: ',
        },
        location: {
          text: 'You will find Unique Dental Clinic on KN 102 St, Kigali, Rwanda. We are open 24 hours a day, Monday through Sunday, for both scheduled visits and urgent dental care. Tap below for directions or to let us know you are on the way.',
          draftPrefix: 'Hello Unique Dental Clinic, could you share directions or confirm availability for: ',
        },
        general: {
          text: 'Thank you for reaching out to Unique Dental Clinic (KN 102 St, Kigali). Our care desk is available 24/7 on WhatsApp to confirm appointments, share exact pricing, and verify insurance coverage. Tap below to send your message directly to our team.',
          draftPrefix: 'Hello Unique Dental Clinic, ',
        },
      },
    },
    servicesSection: {
      kicker: 'Dental Services',
      heading: 'Complete, calm dental care under one roof',
      subtext:
        'Every treatment starts with an honest conversation, gentle numbing when needed, and clear pricing—whether you are booking a routine cleaning or need help at 2 a.m.',
      unsureLink: 'Not sure what you need? Ask us',
      unsureWhatsapp:
        'Hello Unique Dental Clinic, could you help me choose the right appointment?',
      items: [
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
      ],
      emergencyBand: {
        kicker: '24/7 Emergency Care · Monday – Sunday',
        heading: 'Woke up with severe tooth pain? A dentist is on call right now.',
        body: 'Do not wait until morning for toothache relief, swelling, bleeding, or a broken tooth. Reach our emergency team on KN 102 St any hour of the day or night.',
        callPrefix: 'Call',
        whatsappBtn: 'WhatsApp Emergency',
        whatsappMsg:
          'URGENT 24/7 Emergency: I need immediate dental care at Unique Dental Clinic on KN 102 St.',
      },
    },
    bookingSection: {
      kicker: 'How Booking Works',
      heading: 'From WhatsApp message to calm chair in three steps',
      cta: 'Start on WhatsApp',
      ctaMsg: 'Hello Unique Dental Clinic, I would like to start booking an appointment.',
      steps: [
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
      ],
      galleryKicker: 'Inside Our Clinic',
      galleryHeading: 'A bright, spotless space on KN 102 St',
      galleryLink: 'See map & directions',
      viewPhotoPrefix: 'View larger photo',
      closePreview: 'Close photo preview',
      galleryCaptions: [
        {
          caption: 'Calm Reception Desk',
          detail: 'Natural daylight and welcoming check-in overlooking Kigali.',
          alt: 'Bright sunlit reception desk at Unique Dental Clinic overlooking Kigali hills',
        },
        {
          caption: 'Dedicated Treatment Bays',
          detail: 'Clear pathways to restorative, orthodontic, and surgical rooms.',
          alt: 'Unique Dental Clinic upper level treatment bay corridor on KN 102 St',
        },
        {
          caption: 'Easy Mezzanine Access',
          detail: 'Clean, airy clinic wing located conveniently on KN 102 St.',
          alt: 'Entrance balcony floor of Unique Dental Clinic in Kigali',
        },
      ],
    },
    insuranceSection: {
      kicker: 'Insurance & Payment Flexibility',
      heading: 'Clear pricing before you sit in the chair',
      body: 'Send us a photo of your medical insurance card on WhatsApp before your visit. We confirm your eligibility and any out-of-pocket balance in minutes—no awkward surprises at checkout.',
      notes: [
        'Pre-visit verification directly on WhatsApp',
        'Clear explanation of co-pays and uncovered items',
        'Detailed clinical receipts for reimbursement claims',
        'No hidden emergency night-time surprise fees',
      ],
      readyLabel: 'Ready to verify',
      readyDesc: 'Send a pre-filled message to check coverage or confirm treatment cost.',
      verifyBtn: 'Verify on WhatsApp',
      options: [
        {
          id: 'insurance',
          name: 'Medical Insurance Verification',
          summary:
            'Send a photo of your insurance card on WhatsApp so we confirm your coverage before you visit.',
          prefill:
            'Hello Unique Dental Clinic, I would like to verify if my medical insurance is accepted and check my coverage.',
        },
        {
          id: 'mtn-momo',
          name: 'MTN MoMo',
          summary:
            'Fast, contactless mobile money payments right at reception after your appointment.',
          prefill:
            'Hello Unique Dental Clinic, I plan to pay with MTN MoMo. Could you confirm pricing for my visit?',
        },
        {
          id: 'airtel-money',
          name: 'Airtel Money',
          summary:
            'Instant Airtel Money acceptance for both routine appointments and emergency visits.',
          prefill:
            'Hello Unique Dental Clinic, I plan to pay with Airtel Money. Could you help me book an appointment?',
        },
        {
          id: 'card',
          name: 'Debit & Credit Cards',
          summary:
            'Tap or chip payment accepted for Visa and Mastercard, with itemized receipts provided.',
          prefill:
            'Hello Unique Dental Clinic, I would like to book a visit and pay by card. What times are open?',
        },
      ],
    },
    locationSection: {
      kicker: 'Location & Hours',
      heading: 'Find us on KN 102 St, Kigali',
      body: 'Easy to reach for routine visits and late-night emergencies—with clear signage at our reception desk.',
      addressLabel: 'Address',
      copyAddress: 'Copy address',
      addressCopied: 'Address copied',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Open 24 Hours · Monday – Sunday',
      phoneLabel: 'Phone & WhatsApp',
      copyPhone: 'Copy number',
      phoneCopied: 'Number copied',
      whatsappBtn: 'WhatsApp Clinic',
      whatsappMsg:
        'Hello Unique Dental Clinic, I am heading to KN 102 St and would appreciate quick directions.',
      callBtn: 'Call 24/7',
      mapTitle: 'Map showing Unique Dental Clinic on KN 102 St, Kigali, Rwanda',
      openMaps: 'Open in Google Maps',
    },
    footer: {
      description:
        'Gentle, modern, and affordable dental care for families and emergency patients across Kigali.',
      clinicTitle: 'Clinic',
      visitTitle: 'Visit or Reach Us',
      chatBtn: 'Chat on WhatsApp',
      chatMsg: 'Hello Unique Dental Clinic, I would like to book an appointment.',
      rights: 'All rights reserved.',
      bottomLine: 'KN 102 St, Kigali, Rwanda · Open 24/7',
    },
  },

  rw: {
    htmlTitle: 'Unique Dental Clinic — Ubuvuzi bw’Amenyo 24/7 i Kigali, Rwanda',
    tagline: 'Inseko Yawe, Ishyaka Ryacu!',
    hoursShort: 'Dufunguye amasaha 24 · Ku wa Mbere – Ku Cyumweru',
    hoursDetail: 'Ubuvuzi bw’ihutirwa n’ubusanzwe bw’amenyo amasaha 24/7',
    nav: {
      services: 'Serivisi',
      emergency: 'Ibyihutirwa 24/7',
      insurance: 'Ubwishingizi',
      location: 'Aho dukorera',
      bookBtn: 'Fata gahunda kuri WhatsApp',
      openMenu: 'Fungura menu',
      closeMenu: 'Funga menu',
      homeAria: 'Ahabanza - Unique Dental Clinic',
      languageAria: 'Hitamo ururimi',
    },
    hero: {
      headline: 'Ubuvuzi bw’Amenyo Butababaza, Amasaha 24/7 kuri KN 102 St',
      subheadline:
        'Koza amenyo butababaza, kuboneza amenyo (braces), kuyacyesha, no kuvura uburibwe bw’amenyo bw’ihutirwa igihe icyo ari cyo cyose i Kigali—fata gahunda kuri WhatsApp mu minota mike.',
      primaryCta: 'Fata Gahunda kuri WhatsApp',
      secondaryCta: 'Hamagara Ubutabazi 24/7',
      metaPayment: 'Twakira ubwishingizi na MoMo',
      whatsappGreeting:
        'Muraho Unique Dental Clinic, ndashaka gufata gahunda yo kwivuza amenyo kuri KN 102 St.',
    },
    highlights: [
      {
        title: 'Muganga w’Ibyihutirwa 24/7',
        detail: 'Dukora buri munsi, nijoro no muri weekend',
      },
      {
        title: 'Ubuvuzi Butababaza',
        detail: 'Abaganga bitonda kandi batera ikinya neza',
      },
      {
        title: 'Isuku n’Ikoranabuhanga',
        detail: 'Ibikoresho bisukurwa neza mbere ya buri murwayi',
      },
      {
        title: 'Ibiciro Bisobanutse',
        detail: 'Ubwishingizi, MoMo n’amakarita biremewe',
      },
    ],
    bot: {
      ariaLabel: 'Unique Dental Clinic — Gufata gahunda kuri WhatsApp 24/7',
      subtitle: 'Gufata gahunda 24/7 · Igisubizo ako kanya',
      restartTitle: 'Tangira ikiganiro bushya',
      todayLabel: 'Uyu munsi · Ubufasha bwa WhatsApp',
      welcome:
        'Murakaza neza muri Unique Dental Clinic kuri KN 102 St, Kigali. Kanda ku kibazo cyihuse hano hasi cyangwa wandike ikibazo ufite ku menyo uherezwe ubufasha ako kanya.',
      welcomeDraft:
        'Muraho Unique Dental Clinic, ndashaka gufata gahunda cyangwa kubaza ikibazo ku menyo.',
      quickTitle: 'Ibibazo byihuse',
      inputPlaceholder: 'Baza ku buribwe, braces, koza amenyo, cyangwa ubwishingizi…',
      inputLabel: 'Andika ikibazo cyawe cyangwa ibimenyetso',
      sendLabel: 'Ohereza ubutumwa',
      typingText: 'Turategura igisubizo…',
      continueBtn: 'Komeza kuri WhatsApp',
      callNowBtn: 'Hamagara ubu',
      nowLabel: 'Ubu',
      quickQuestions: [
        {
          id: 'emergency',
          label: 'Uburibwe bukabije 24/7',
          prompt: 'Mfite uburibwe bukabije bw’amenyo / ikibazo cyihutirwa.',
          reply:
            'Dufunguye amasaha 24/7 kandi dufite muganga w’ibyihutirwa kuri KN 102 St, Kigali. Niba ubabara cyane, ubyimbye cyangwa wavunitse iryinyo, kanda hano hasi utwandikire kuri WhatsApp cyangwa uhamagare +250 784 491 494 tugutegurire icyumba ako kanya.',
          whatsappDraft:
            'BYIHUTIRWA: Mfite uburibwe bukabije bw’amenyo / ikibazo cyihutirwa, ndashaka kubona muganga muri Unique Dental Clinic vuba bishoboka.',
          isUrgent: true,
        },
        {
          id: 'cleaning',
          label: 'Koza no gucyesha amenyo',
          prompt: 'Ndashaka kubaza ibijyanye no koza no gucyesha amenyo.',
          reply:
            'Koza amenyo (scaling & polishing) bitwara hafi iminota 40 kandi nta buribwe bitera. Gucyesha amenyo bikorwa mu buryo butangiza ishinya cyangwa iryinyo. Twandikire umunsi ugushimishije kuri WhatsApp tugushyire kuri gahunda.',
          whatsappDraft:
            'Muraho Unique Dental Clinic, ndashaka gufata gahunda yo koza amenyo no kumenya ibiciro byo kuyacyesha.',
        },
        {
          id: 'braces',
          label: 'Braces no kuboneza amenyo',
          prompt: 'Gushyiraho braces n’inama za muganga bikorwa bite?',
          reply:
            'Dutanga serivisi yo kuboneza amenyo (braces) ku rubyiruko no ku bakuze. Iyo uje bwa mbere, muganga asuzuma imiterere y’amenyo, akagusobanurira igihe bizatwara n’uburyo bwo kwishyura bworoshye. Kanda hano hasi ufate gahunda.',
          whatsappDraft:
            'Muraho Unique Dental Clinic, ndashaka gufata gahunda yo kugisha inama kuri braces no kuboneza amenyo.',
        },
        {
          id: 'insurance',
          label: 'Ubwishingizi twakira',
          prompt: 'Ni ubuhe bwishingizi n’uburyo bwo kwishyura mwakira?',
          reply:
            'Ohereza ifoto y’ikarita yawe y’ubwishingizi kuri WhatsApp mbere yo kuza—abatwakira abakiriya baguha amakuru mu minota mike niba bwemewe n’icyo usabwa kwishyura. Twakira kandi MTN MoMo, Airtel Money, na Visa/Mastercard.',
          whatsappDraft:
            'Muraho Unique Dental Clinic, ndashaka kumenya niba ubwishingizi bwanjye bwemewe mbere yo kuza kwivuza.',
        },
      ],
      replies: {
        emergency: {
          text: 'Twihanganishije ku buribwe ufite. Muganga w’ibyihutirwa ari kuri KN 102 St, Kigali amasaha 24/7. Irinde gukanja uruhande rubabara, niba hava amaraso make wiyunyuguze n’amazi y’akazuyazi arimo umunyu muke, maze ukande hano hasi cyangwa uhamagare +250 784 491 494 tukwakire ako kanya.',
          draftPrefix: 'Ubufasha bwihutirwa ku menyo: ',
          isUrgent: true,
        },
        cleaning: {
          text: 'Koza amenyo (scaling & polishing) no gusuzumwa bitwara hafi iminota 40 kandi bikorwa nta buribwe. Gucyesha amenyo bikorwa ku buryo budatera ububabare cyangwa ngo bwangize amenyo. Twandikire umunsi ukunogeye kuri WhatsApp.',
          draftPrefix: 'Muraho Unique Dental Clinic, ndashaka amakuru kuri: ',
        },
        braces: {
          text: 'Dushyiraho braces kandi tukaboneza amenyo ku bana bakuru no ku bakuze. Muganga asuzuma amenyo yawe, akagusobanurira igihe bizatwara n’uburyo bwo kwishyura mu byiciro. Kanda hano hasi ufate gahunda.',
          draftPrefix: 'Muraho Unique Dental Clinic, ndashaka kubaza kuri braces: ',
        },
        restorative: {
          text: 'Dukora kuziba amenyo (fillings), kuvura imizi (root canal), gukura amenyo nta buribwe, gushyiraho amenyo y’insimburangingo (crowns, bridges na dentures) dukoresheje ibikoresho bisukuye neza. Twandikire kuri WhatsApp muganga agusuzume.',
          draftPrefix: 'Muraho Unique Dental Clinic, ndashaka gufata gahunda yo gusuzumwa ku kibazo cya: ',
        },
        pediatric: {
          text: 'Abana bakirwa neza cyane muri Unique Dental Clinic. Dukora mu bwitonzi no mu rukundo mu koza amenyo y’abana, kuyarinda umusemburo (fluoride), no kuvura indwara z’amenyo kugira ngo umwana yumve atekanye.',
          draftPrefix: 'Muraho Unique Dental Clinic, ndashaka gufata gahunda y’umwana cyangwa umuryango: ',
        },
        insurance: {
          text: 'Ibiciro byacu birasobanutse kandi tugenzura ubwishingizi kuri WhatsApp mbere y’uko uhaguruka—ohereza ifoto y’ikarita yawe n’ubuvuzi ukeneye. Ku batishyura n’ubwishingizi, twakira MTN MoMo, Airtel Money, n’amakarita.',
          draftPrefix: 'Muraho Unique Dental Clinic, mfite ikibazo ku bwishingizi cyangwa ibiciro: ',
        },
        location: {
          text: 'Unique Dental Clinic iherereye kuri KN 102 St, Kigali, Rwanda. Dufunguye amasaha 24 ku munsi, kuva ku wa Mbere kugeza ku Cyumweru, ku buvuzi busanzwe n’ubwihutirwa. Kanda hano hasi tukwereke inzira.',
          draftPrefix: 'Muraho Unique Dental Clinic, ndashaka amakuru y’icyerekezo cyangwa gahunda kuri: ',
        },
        general: {
          text: 'Murakoze kutwandikira muri Unique Dental Clinic (KN 102 St, Kigali). Dushobora kubafasha amasaha 24/7 kuri WhatsApp gufata gahunda, kubaha ibiciro bisobanutse, no kugenzura ubwishingizi. Kanda hano hasi mutwandikire.',
          draftPrefix: 'Muraho Unique Dental Clinic, ',
        },
      },
    },
    servicesSection: {
      kicker: 'Serivisi z’Amenyo',
      heading: 'Ubuvuzi bw’amenyo bwuzuye kandi bwizewe ahantu hamwe',
      subtext:
        'Buri buvuzi butangira n’ikiganiro cyiza, gutera ikinya mu bwitonzi iyo bikenewe, n’ibiciro bisobanutse—waba uje koza amenyo cyangwa ukeneye ubufasha mu gicuku.',
      unsureLink: 'Ntuzi serivisi ukeneye? Tubaze',
      unsureWhatsapp:
        'Muraho Unique Dental Clinic, mwadufasha guhitamo serivisi ikwiye?',
      items: [
        {
          id: 'emergency-care',
          index: '01',
          title: 'Ubuvuzi bw’Amenyo bw’Ibyihutirwa 24/7',
          subtitle: 'Kugabanya uburibwe ako kanya · Amanywa n’ijoro',
          description:
            'Uburibwe bukabije bw’amenyo, kubyimba mu maso, iryinyo ryavunitse cyangwa ryavuyemo, kuzibuka kw’iryinyo, cyangwa kuva amaraso. Muganga w’ibyihutirwa ahari amasaha yose.',
          careNote: 'Twakira abihutirwa ako kanya',
          icon: 'siren',
          whatsappMessage:
            'Muraho Unique Dental Clinic, nkeneye ubuvuzi bw’amenyo bwihutirwa (24/7). Mwambwira igihe cya vuba naza?',
          ctaLabel: 'Saba Ubufasha Bwihutirwa',
          isEmergency: true,
        },
        {
          id: 'checkups-cleaning',
          index: '02',
          title: 'Gusuzumwa no Koza Amenyo',
          subtitle: 'Kwirinda indwara · Gukuraho imyanda',
          description:
            'Isuzuma ryimbitse ry’akanwa, koza amenyo (scaling) bigakuraho imyanda n’ibizinga (plaque na tartar), no kuyasena neza kugira ngo ishinya igume ari nzima.',
          careNote: 'Hafi iminota 40 · Nta buribwe',
          icon: 'sparkles',
          whatsappMessage:
            'Muraho Unique Dental Clinic, ndashaka gufata gahunda yo gusuzumwa no koza amenyo. Ni ryari mufite umwanya?',
          ctaLabel: 'Baza / Fata gahunda kuri WhatsApp',
        },
        {
          id: 'whitening-cosmetic',
          index: '03',
          title: 'Gucyesha Amenyo no Kuyatunganya',
          subtitle: 'Gucyesha neza bitangiza iryinyo',
          description:
            'Tuma amenyo yahinduye ibara yongera kuba yererana hakoreshejwe uburyo bwa kiganga budatera ububabare, hamwe no guha inseko yawe ubwiza karemano.',
          careNote: 'Impinduka igaragara ako kanya',
          icon: 'sun',
          whatsappMessage:
            'Muraho Unique Dental Clinic, ndashaka amakuru ku bijyanye no gucyesha amenyo n’ibiciro byabyo.',
          ctaLabel: 'Baza / Fata gahunda kuri WhatsApp',
        },
        {
          id: 'braces-orthodontics',
          index: '04',
          title: 'Braces no Kuboneza Amenyo',
          subtitle: 'Urubyiruko n’abakuze · Kuringaniza amenyo',
          description:
            'Gahunda ziteguwe ku buryo bwihariye zo kuringaniza amenyo y’inshuro cyangwa arimo imyanya. Gukurikirana neza intambwe ku yindi kugeza urangije.',
          careNote: 'Inama n’uburyo bwo kwishyura bworoshye',
          icon: 'smile',
          whatsappMessage:
            'Muraho Unique Dental Clinic, ndashaka kugisha inama kuri braces no kuboneza amenyo.',
          ctaLabel: 'Baza / Fata gahunda kuri WhatsApp',
        },
        {
          id: 'restorative-care',
          index: '05',
          title: 'Kuziba, Kuvura Imizi no Gukura Amenyo',
          subtitle: 'Ubuvuzi bw’amenyo butababaza',
          description:
            'Kuziba amenyo hakoreshejwe ibara ryayo karemano, kuvura imizi (root canal) ngo iryinyo ritavaho, gukura amenyo nta buribwe, na crowns/bridges bisukuye.',
          careNote: 'Gutera ikinya kugira ngo utababara',
          icon: 'shield',
          whatsappMessage:
            'Muraho Unique Dental Clinic, nkeneye amakuru yo kuziba amenyo, kuvura imizi cyangwa gukura iryinyo.',
          ctaLabel: 'Baza / Fata gahunda kuri WhatsApp',
        },
        {
          id: 'pediatric-family',
          index: '06',
          title: 'Ubuvuzi bw’Abana n’Umuryango',
          subtitle: 'Abana bato, abangavu n’ababyeyi',
          description:
            'Twakira abana mu buryo bworoshye kandi budateye ubwoba—harimo gusuzuma amenyo, kuyarinda na fluoride, no kuvura utwenge ku menyo.',
          careNote: 'Ikirere kinezeza abana',
          icon: 'heart',
          whatsappMessage:
            'Muraho Unique Dental Clinic, ndashaka gufata gahunda y’ubuvuzi bw’amenyo ku mwana wanjye / umuryango.',
          ctaLabel: 'Baza / Fata gahunda kuri WhatsApp',
        },
      ],
      emergencyBand: {
        kicker: 'Ubuvuzi bw’Ibyihutirwa 24/7 · Ku wa Mbere – Ku Cyumweru',
        heading: 'Wabyutse ufite uburibwe bukabije? Muganga ahari ubu.',
        body: 'Ntutegereze ngo buracye ufite uburibwe bw’iryinyo, kubyimba, kuva amaraso cyangwa iryinyo ryavunitse. Twandikire cyangwa uhamagare kuri KN 102 St isaha iyo ari yo yose.',
        callPrefix: 'Hamagara',
        whatsappBtn: 'Ubutabazi kuri WhatsApp',
        whatsappMsg:
          'BYIHUTIRWA 24/7: Nkeneye ubuvuzi bw’amenyo ako kanya muri Unique Dental Clinic kuri KN 102 St.',
      },
    },
    bookingSection: {
      kicker: 'Uko Gufata Gahunda Bikorwa',
      heading: 'Kuva ku butumwa bwa WhatsApp kugeza kuri muganga mu ntambwe eshatu',
      cta: 'Tangira kuri WhatsApp',
      ctaMsg: 'Muraho Unique Dental Clinic, ndashaka gufata gahunda yo kwivuza amenyo.',
      steps: [
        {
          number: '01',
          title: 'Twandikire kuri WhatsApp igihe icyo ari cyo cyose',
          description:
            'Ohereza ubutumwa bugufi bugaragaza ikibazo cy’amenyo ufite, gahunda yo kuyoza cyangwa uburibwe bwihutirwa—amanywa, nijoro cyangwa muri weekend.',
          meta: 'Dukora amasaha 24/7',
        },
        {
          number: '02',
          title: 'Emeza isaha n’ubwishingizi mu minota mike',
          description:
            'Twandikire isaha ukunda kandi utwoherereze ifoto y’ikarita y’ubwishingizi. Tuguha igiciro gisobanutse mbere y’uko uhaguruka.',
          meta: 'Ibiciro bisobanutse mbere',
        },
        {
          number: '03',
          title: 'Sura ivuriro ryacu kuri KN 102 St nta gutegereza',
          description:
            'Gera ku isaha mwumvikanye, usange icyumba gisukuye kandi muganga yiteguye kukwakira neza.',
          meta: 'KN 102 St, Kigali',
        },
      ],
      galleryKicker: 'Imbere mu Ivuriro Ryacu',
      galleryHeading: 'Ahantu hasa neza kandi hasukuye kuri KN 102 St',
      galleryLink: 'Reba ikarita n’icyerekezo',
      viewPhotoPrefix: 'Reba ifoto nini',
      closePreview: 'Funga ifoto',
      galleryCaptions: [
        {
          caption: 'Aho Bakirira Abagana Ivuriro',
          detail: 'Hafi y’umucyo wa kamere kandi hagaragara imisozi myiza ya Kigali.',
          alt: 'Ahakirirwa abarwayi muri Unique Dental Clinic hagaragara imisozi ya Kigali',
        },
        {
          caption: 'Ibyumba by’Ubuvuzi Bihariye',
          detail: 'Inzira zisobanutse zerekeza mu byumba byo kuziba, braces no kubaga.',
          alt: 'Inzira y’ibyumba by’ubuvuzi muri Unique Dental Clinic kuri KN 102 St',
        },
        {
          caption: 'Kugerayo mu Bworoherane',
          detail: 'Ivuriro ryisanzuye kandi rifite umwuka mwiza kuri KN 102 St.',
          alt: 'Urugi rw’ivuriro Unique Dental Clinic mu nyubako yo hejuru i Kigali',
        },
      ],
    },
    insuranceSection: {
      kicker: 'Ubwishingizi n’Uburyo bwo Kwishyura',
      heading: 'Menya ibiciro mbere yo kwicara ku ntebe ya muganga',
      body: 'Ohereza ifoto y’ikarita yawe y’ubwishingizi kuri WhatsApp mbere yo kuza. Twemeza niba bwemewe n’ayo usabwa kwishyura mu minota mike—nta bitunguranye.',
      notes: [
        'Kugenzura ubwishingizi mbere yo kuza kuri WhatsApp',
        'Ibisobanuro birambuye ku mafaranga usabwa kwishyura',
        'Inyemezabuguzi zisobanutse zo guhabwa amafaranga n’ubwishingizi',
        'Nta mafaranga yihishe yo kuvurwa mu gicuku',
      ],
      readyLabel: 'Byiteguye kugenzurwa',
      readyDesc: 'Ohereza ubutumwa bwateguwe umenye uko ubwishingizi cyangwa ibiciro bihagaze.',
      verifyBtn: 'Genzura kuri WhatsApp',
      options: [
        {
          id: 'insurance',
          name: 'Kugenzura Ubwishingizi',
          summary:
            'Ohereza ifoto y’ikarita y’ubwishingizi kuri WhatsApp tukumenyeshe niba bwemewe mbere yo kuza.',
          prefill:
            'Muraho Unique Dental Clinic, ndashaka kugenzura niba ubwishingizi bwanjye bwemewe i wanyu.',
        },
        {
          id: 'mtn-momo',
          name: 'MTN MoMo',
          summary:
            'Ishyura vuba kandi byoroshye ukoresheje MTN MoMo nyuma yo kuvurwa.',
          prefill:
            'Muraho Unique Dental Clinic, nzishyura na MTN MoMo. Mwadufasha kumenya ibiciro by’isuzuma?',
        },
        {
          id: 'airtel-money',
          name: 'Airtel Money',
          summary:
            'Twakira Airtel Money ako kanya ku buvuzi busanzwe n’ubwihutirwa.',
          prefill:
            'Muraho Unique Dental Clinic, nzishyura na Airtel Money. Mwadufasha gufata gahunda?',
        },
        {
          id: 'card',
          name: 'Amakarita ya Banki (Visa/Mastercard)',
          summary:
            'Wishyura ukoresheje ikarita ya debit cyangwa credit, ugahabwa n’inyemezabuguzi.',
          prefill:
            'Muraho Unique Dental Clinic, ndashaka gufata gahunda no kwishyura n’ikarita ya banki.',
        },
      ],
    },
    locationSection: {
      kicker: 'Aho Dukorera n’Amasaha',
      heading: 'Turi kuri KN 102 St, Kigali',
      body: 'Horoheye kugerwaho ku buvuzi busanzwe no mu gihe cy’ijoro—dufite ibyapa bigaragara aho bakirira.',
      addressLabel: 'Aderesi',
      copyAddress: 'Koporora aderesi',
      addressCopied: 'Aderesi yakoporowe',
      hoursLabel: 'Amasaha yo Gukora',
      hoursValue: 'Dufunguye amasaha 24 · Ku wa Mbere – Ku Cyumweru',
      phoneLabel: 'Telefone & WhatsApp',
      copyPhone: 'Koporora nimero',
      phoneCopied: 'Nimero yakoporowe',
      whatsappBtn: 'Twandikire kuri WhatsApp',
      whatsappMsg:
        'Muraho Unique Dental Clinic, ndi mu nzira nza kuri KN 102 St, mwaduha icyerekezo?',
      callBtn: 'Hamagara 24/7',
      mapTitle: 'Ikarita yerekana Unique Dental Clinic kuri KN 102 St, Kigali, Rwanda',
      openMaps: 'Fungura muri Google Maps',
    },
    footer: {
      description:
        'Ubuvuzi bw’amenyo bugezweho, butababaza kandi budahenze ku miryango n’abarwayi b’ibyihutirwa i Kigali.',
      clinicTitle: 'Ivuriro',
      visitTitle: 'Tugereho cyangwa Utuvugishe',
      chatBtn: 'Twandikire kuri WhatsApp',
      chatMsg: 'Muraho Unique Dental Clinic, ndashaka gufata gahunda.',
      rights: 'Uburenganzira bwose burarinzwe.',
      bottomLine: 'KN 102 St, Kigali, Rwanda · Dufunguye 24/7',
    },
  },

  fr: {
    htmlTitle: 'Unique Dental Clinic — Soins Dentaires 24h/24 à Kigali, Rwanda',
    tagline: 'Votre Sourire, Notre Passion !',
    hoursShort: 'Ouvert 24h/24 · Lun – Dim',
    hoursDetail: 'Urgences dentaires & soins courants 24h/24 et 7j/7',
    nav: {
      services: 'Services',
      emergency: 'Urgence 24/7',
      insurance: 'Assurance',
      location: 'Adresse',
      bookBtn: 'Réserver sur WhatsApp',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      homeAria: 'Accueil Unique Dental Clinic',
      languageAria: 'Choisir la langue',
    },
    hero: {
      headline: 'Soins dentaires doux et urgences 24h/24 sur KN 102 St',
      subheadline:
        'Détartrages sans douleur, appareil dentaire, blanchiment respectueux de l’émail et soulagement d’urgence à toute heure à Kigali — réservez sur WhatsApp en quelques minutes.',
      primaryCta: 'Prendre rendez-vous sur WhatsApp',
      secondaryCta: 'Appel d’urgence 24/7',
      metaPayment: 'Assurances & MoMo acceptés',
      whatsappGreeting:
        'Bonjour Unique Dental Clinic, je souhaite prendre rendez-vous sur KN 102 St.',
    },
    highlights: [
      {
        title: 'Dentiste de garde 24/7',
        detail: 'Ouvert tous les jours, nuits et week-ends',
      },
      {
        title: 'Soins doux & sans douleur',
        detail: 'Équipe rassurante et anesthésie locale efficace',
      },
      {
        title: 'Stérilisation moderne',
        detail: 'Instruments rigoureusement désinfectés',
      },
      {
        title: 'Tarifs transparents',
        detail: 'Assurances, MoMo et cartes bancaires acceptés',
      },
    ],
    bot: {
      ariaLabel: 'Assistant de réservation WhatsApp 24/7 — Unique Dental Clinic',
      subtitle: 'Réservation 24/7 · Réponse immédiate',
      restartTitle: 'Recommencer la conversation',
      todayLabel: 'Aujourd’hui · Aperçu WhatsApp',
      welcome:
        'Bienvenue chez Unique Dental Clinic sur KN 102 St, Kigali. Cliquez sur une question rapide ci-dessous ou décrivez votre besoin pour obtenir une réponse immédiate.',
      welcomeDraft:
        'Bonjour Unique Dental Clinic, je souhaite prendre rendez-vous ou poser une question.',
      quickTitle: 'Questions rapides',
      inputPlaceholder: 'Douleur, bagues, détartrage ou assurance…',
      inputLabel: 'Écrivez votre question ou symptôme dentaire',
      sendLabel: 'Envoyer le message',
      typingText: 'Préparation de votre réponse…',
      continueBtn: 'Continuer sur WhatsApp',
      callNowBtn: 'Appeler',
      nowLabel: 'Maintenant',
      quickQuestions: [
        {
          id: 'emergency',
          label: 'Urgence mal de dents 24/7',
          prompt: 'J’ai une rage de dents / une urgence dentaire.',
          reply:
            'Nous sommes ouverts 24h/24 et 7j/7 avec un dentiste de garde sur KN 102 St, Kigali. En cas de douleur aiguë, de gonflement ou de dent cassée, envoyez vos symptômes sur WhatsApp ou appelez le +250 784 491 494 pour être pris en charge immédiatement.',
          whatsappDraft:
            'URGENT : J’ai une forte douleur dentaire / urgence et je dois consulter le dentiste de garde à Unique Dental Clinic dès que possible.',
          isUrgent: true,
        },
        {
          id: 'cleaning',
          label: 'Détartrage & Blanchiment',
          prompt: 'Je souhaite des infos sur le détartrage et le blanchiment.',
          reply:
            'Notre détartrage-polissage doux dure environ 40 minutes et élimine le tartre sans douleur. Le blanchiment clinique peut être combiné à votre bilan ou planifié séparément. Indiquez-nous votre jour idéal sur WhatsApp.',
          whatsappDraft:
            'Bonjour Unique Dental Clinic, je souhaite réserver un détartrage et connaître les tarifs du blanchiment.',
        },
        {
          id: 'braces',
          label: 'Bagues & Orthodontie',
          prompt: 'Comment se déroule une consultation d’orthodontie ?',
          reply:
            'Nous proposons l’alignement dentaire pour adolescents et adultes. La première consultation comprend un bilan complet, une estimation de durée et un plan de paiement clair. Écrivez-nous sur WhatsApp pour réserver.',
          whatsappDraft:
            'Bonjour Unique Dental Clinic, je souhaite réserver une consultation d’orthodontie / bagues.',
        },
        {
          id: 'insurance',
          label: 'Assurances acceptées',
          prompt: 'Quelles assurances et moyens de paiement acceptez-vous ?',
          reply:
            'Envoyez une photo nette de votre carte d’assurance sur WhatsApp avant votre visite : notre accueil vérifie votre prise en charge en quelques minutes. Nous acceptons aussi MTN MoMo, Airtel Money et Visa/Mastercard.',
          whatsappDraft:
            'Bonjour Unique Dental Clinic, je souhaite vérifier si mon assurance médicale est acceptée avant mon rendez-vous.',
        },
      ],
      replies: {
        emergency: {
          text: 'Nous sommes désolés pour votre douleur. Notre dentiste de garde est disponible 24h/24 sur KN 102 St, Kigali. Évitez de mâcher de ce côté, rincez doucement à l’eau tiède légèrement salée et cliquez ci-dessous ou appelez le +250 784 491 494 pour une prise en charge rapide.',
          draftPrefix: 'URGENCE Dentaire : ',
          isUrgent: true,
        },
        cleaning: {
          text: 'Le détartrage, le polissage et l’examen de routine durent environ 40 minutes et sont réalisés en douceur. Le blanchiment dentaire protège l’émail et limite la sensibilité. Partagez votre créneau préféré sur WhatsApp.',
          draftPrefix: 'Bonjour Unique Dental Clinic, je souhaite me renseigner sur : ',
        },
        braces: {
          text: 'Nous accompagnons les adolescents et les adultes pour l’alignement dentaire. Lors de la consultation, le dentiste évalue votre occlusion, détaille la durée prévue et propose un échéancier transparent.',
          draftPrefix: 'Bonjour Unique Dental Clinic, je souhaite poser une question sur l’orthodontie : ',
        },
        restorative: {
          text: 'Nous réalisons les composites couleur dent, les traitements de canal en douceur, les extractions indolores, les couronnes, bridges et prothèses avec une anesthésie locale adaptée et une stérilisation stricte.',
          draftPrefix: 'Bonjour Unique Dental Clinic, je souhaite un examen pour : ',
        },
        pediatric: {
          text: 'Les enfants sont chaleureusement accueillis à Unique Dental Clinic. Nous avançons à leur rythme pour les bilans, les soins préventifs au fluor, les scellements et le traitement des caries.',
          draftPrefix: 'Bonjour Unique Dental Clinic, je souhaite réserver une visite pédiatrique / familiale : ',
        },
        insurance: {
          text: 'Nos tarifs sont transparents et nous vérifions votre assurance sur WhatsApp avant votre venue : envoyez simplement une photo de votre carte. Nous acceptons aussi MTN MoMo, Airtel Money et les cartes bancaires.',
          draftPrefix: 'Bonjour Unique Dental Clinic, j’ai une question sur l’assurance / les tarifs : ',
        },
        location: {
          text: 'Unique Dental Clinic se trouve sur KN 102 St, Kigali, Rwanda. Nous sommes ouverts 24h/24 et 7j/7 pour les consultations programmées et les urgences. Cliquez ci-dessous pour obtenir l’itinéraire.',
          draftPrefix: 'Bonjour Unique Dental Clinic, pouvez-vous m’indiquer l’itinéraire ou les disponibilités pour : ',
        },
        general: {
          text: 'Merci de contacter Unique Dental Clinic (KN 102 St, Kigali). Notre équipe répond 24h/24 sur WhatsApp pour confirmer votre rendez-vous, vous indiquer nos tarifs et vérifier votre assurance.',
          draftPrefix: 'Bonjour Unique Dental Clinic, ',
        },
      },
    },
    servicesSection: {
      kicker: 'Soins dentaires',
      heading: 'Des soins complets et apaisants sous un même toit',
      subtext:
        'Chaque traitement commence par une écoute attentive, une anesthésie douce si nécessaire et un tarif clair — pour un simple contrôle comme pour une urgence à 2h du matin.',
      unsureLink: 'Besoin d’un conseil ? Demandez-nous',
      unsureWhatsapp:
        'Bonjour Unique Dental Clinic, pouvez-vous m’aider à choisir le bon rendez-vous ?',
      items: [
        {
          id: 'emergency-care',
          index: '01',
          title: 'Urgences Dentaires 24h/24',
          subtitle: 'Soulagement immédiat · Jour et nuit',
          description:
            'Rage de dents aiguë, gonflement du visage, dent cassée ou expulsée, plombage perdu ou saignement. Un dentiste de garde est disponible à toute heure.',
          careNote: 'Accueil prioritaire & garde 24/7',
          icon: 'siren',
          whatsappMessage:
            'Bonjour Unique Dental Clinic, j’ai besoin d’un soin dentaire d’urgence 24h/24. Quelle est votre disponibilité immédiate ?',
          ctaLabel: 'Demander une urgence',
          isEmergency: true,
        },
        {
          id: 'checkups-cleaning',
          index: '02',
          title: 'Bilan & Détartrage',
          subtitle: 'Prévention · Nettoyage & polissage',
          description:
            'Examen complet, détartrage ultrasonique en douceur pour retirer plaque et tartre, polissage des taches et conseils pour des gencives saines.',
          careNote: 'Environ 40 minutes · Sans douleur',
          icon: 'sparkles',
          whatsappMessage:
            'Bonjour Unique Dental Clinic, je souhaite réserver un bilan dentaire et un détartrage doux.',
          ctaLabel: 'Demander / Réserver',
        },
        {
          id: 'whitening-cosmetic',
          index: '03',
          title: 'Blanchiment & Esthétique',
          subtitle: 'Éclaircissement sûr & facettes',
          description:
            'Illuminez les dents ternes ou tachées avec un blanchiment clinique respectueux de l’émail, conçu pour limiter la sensibilité et offrir un résultat naturel.',
          careNote: 'Résultats visibles dès la séance',
          icon: 'sun',
          whatsappMessage:
            'Bonjour Unique Dental Clinic, je m’intéresse au blanchiment dentaire et aux soins esthétiques. Quels sont vos tarifs ?',
          ctaLabel: 'Demander / Réserver',
        },
        {
          id: 'braces-orthodontics',
          index: '04',
          title: 'Bagues & Orthodontie',
          subtitle: 'Adolescents & adultes · Alignement',
          description:
            'Plans sur mesure pour dents encombrées, espacées ou désalignées. Suivi régulier, réglages confortables et contention durable.',
          careNote: 'Consultation & paiement flexible',
          icon: 'smile',
          whatsappMessage:
            'Bonjour Unique Dental Clinic, je souhaite prendre rendez-vous pour une consultation d’orthodontie / bagues.',
          ctaLabel: 'Demander / Réserver',
        },
        {
          id: 'restorative-care',
          index: '05',
          title: 'Soins, Dévitalisation & Extractions',
          subtitle: 'Dentisterie restauratrice douce',
          description:
            'Composites esthétiques, traitements de canal sereins, extractions indolores, couronnes et bridges dans des salles rigoureusement stérilisées.',
          careNote: 'Anesthésie locale pour votre confort',
          icon: 'shield',
          whatsappMessage:
            'Bonjour Unique Dental Clinic, je souhaite des informations sur un soin, un traitement de canal ou une extraction.',
          ctaLabel: 'Demander / Réserver',
        },
        {
          id: 'pediatric-family',
          index: '06',
          title: 'Dentisterie Pédiatrique & Familiale',
          subtitle: 'Enfants, parents & suivi familial',
          description:
            'Des visites patientes et rassurantes pour que les enfants se sentent en confiance : contrôles doux, fluor, scellements préventifs et soin des caries.',
          careNote: 'Approche douce adaptée aux enfants',
          icon: 'heart',
          whatsappMessage:
            'Bonjour Unique Dental Clinic, je souhaite réserver une visite familiale ou pédiatrique pour mon enfant.',
          ctaLabel: 'Demander / Réserver',
        },
      ],
      emergencyBand: {
        kicker: 'Urgence 24h/24 · Lundi – Dimanche',
        heading: 'Réveillé par une forte rage de dents ? Un dentiste est de garde maintenant.',
        body: 'N’attendez pas le matin en cas de douleur intense, de gonflement, de saignement ou de dent cassée. Contactez notre équipe sur KN 102 St à toute heure.',
        callPrefix: 'Appeler le',
        whatsappBtn: 'WhatsApp Urgence',
        whatsappMsg:
          'URGENCE 24/7 : J’ai besoin de soins dentaires immédiats à Unique Dental Clinic sur KN 102 St.',
      },
    },
    bookingSection: {
      kicker: 'Comment réserver',
      heading: 'De votre message WhatsApp au fauteuil en trois étapes',
      cta: 'Commencer sur WhatsApp',
      ctaMsg: 'Bonjour Unique Dental Clinic, je souhaite réserver un rendez-vous.',
      steps: [
        {
          number: '01',
          title: 'Écrivez-nous sur WhatsApp à tout moment',
          description:
            'Expliquez brièvement votre besoin, un détartrage de routine ou une douleur urgente — jour, nuit ou week-end, sans attente téléphonique.',
          meta: 'Réponse 24h/24',
        },
        {
          number: '02',
          title: 'Confirmez votre créneau et votre assurance',
          description:
            'Partagez l’horaire souhaité et la photo de votre carte d’assurance. Nous confirmons la prise en charge et le tarif avant votre départ.',
          meta: 'Estimation claire à l’avance',
        },
        {
          number: '03',
          title: 'Rendez-vous sur KN 102 St sans attente',
          description:
            'Arrivez à l’heure confirmée dans une salle calme et parfaitement stérilisée où votre dentiste vous accueille sans délai.',
          meta: 'KN 102 St, Kigali',
        },
      ],
      galleryKicker: 'Notre Cabinet',
      galleryHeading: 'Un espace lumineux et impeccablement propre sur KN 102 St',
      galleryLink: 'Voir le plan et l’itinéraire',
      viewPhotoPrefix: 'Agrandir la photo',
      closePreview: 'Fermer l’aperçu',
      galleryCaptions: [
        {
          caption: 'Accueil Lumineux',
          detail: 'Lumière naturelle et accueil chaleureux face aux collines de Kigali.',
          alt: 'Accueil ensoleillé de Unique Dental Clinic avec vue sur Kigali',
        },
        {
          caption: 'Salles de Soins Dédiées',
          detail: 'Accès fluide aux salles de soins, d’orthodontie et de chirurgie.',
          alt: 'Couloir des salles de soins de Unique Dental Clinic sur KN 102 St',
        },
        {
          caption: 'Accès Facile en Mezzanine',
          detail: 'Une aile aérée et propre idéalement située sur KN 102 St.',
          alt: 'Entrée en mezzanine de Unique Dental Clinic à Kigali',
        },
      ],
    },
    insuranceSection: {
      kicker: 'Assurances & Moyens de paiement',
      heading: 'Des tarifs clairs avant de vous installer',
      body: 'Envoyez la photo de votre carte d’assurance médicale sur WhatsApp avant votre rendez-vous. Nous confirmons votre couverture et le reste à charge en quelques minutes.',
      notes: [
        'Vérification préalable directement sur WhatsApp',
        'Explication transparente du ticket modérateur',
        'Factures détaillées pour vos demandes de remboursement',
        'Aucun frais caché pour les urgences de nuit',
      ],
      readyLabel: 'Prêt à vérifier',
      readyDesc: 'Envoyez un message pré-rempli pour confirmer votre couverture ou nos tarifs.',
      verifyBtn: 'Vérifier sur WhatsApp',
      options: [
        {
          id: 'insurance',
          name: 'Vérification d’assurance',
          summary:
            'Envoyez la photo de votre carte d’assurance sur WhatsApp pour confirmer la prise en charge.',
          prefill:
            'Bonjour Unique Dental Clinic, je souhaite vérifier si mon assurance médicale est acceptée.',
        },
        {
          id: 'mtn-momo',
          name: 'MTN MoMo',
          summary:
            'Paiement mobile rapide et sans contact directement à l’accueil après votre consultation.',
          prefill:
            'Bonjour Unique Dental Clinic, je prévois de régler par MTN MoMo. Pouvez-vous confirmer le tarif ?',
        },
        {
          id: 'airtel-money',
          name: 'Airtel Money',
          summary:
            'Paiement instantané Airtel Money pour les visites courantes comme pour les urgences.',
          prefill:
            'Bonjour Unique Dental Clinic, je souhaite payer par Airtel Money et prendre rendez-vous.',
        },
        {
          id: 'card',
          name: 'Cartes Bancaires (Visa / Mastercard)',
          summary:
            'Paiement sans contact ou par puce accepté avec reçu détaillé remis sur place.',
          prefill:
            'Bonjour Unique Dental Clinic, je souhaite réserver et régler par carte bancaire.',
        },
      ],
    },
    locationSection: {
      kicker: 'Adresse & Horaires',
      heading: 'Retrouvez-nous sur KN 102 St, Kigali',
      body: 'Facilement accessible pour vos contrôles réguliers et vos urgences nocturnes, avec une signalétique claire à l’accueil.',
      addressLabel: 'Adresse',
      copyAddress: 'Copier l’adresse',
      addressCopied: 'Adresse copiée',
      hoursLabel: 'Horaires d’ouverture',
      hoursValue: 'Ouvert 24h/24 · Lundi – Dimanche',
      phoneLabel: 'Téléphone & WhatsApp',
      copyPhone: 'Copier le numéro',
      phoneCopied: 'Numéro copié',
      whatsappBtn: 'Écrire sur WhatsApp',
      whatsappMsg:
        'Bonjour Unique Dental Clinic, je suis en route vers KN 102 St, pouvez-vous m’indiquer l’itinéraire ?',
      callBtn: 'Appeler 24/7',
      mapTitle: 'Carte indiquant Unique Dental Clinic sur KN 102 St, Kigali, Rwanda',
      openMaps: 'Ouvrir dans Google Maps',
    },
    footer: {
      description:
        'Soins dentaires doux, modernes et accessibles pour les familles et les urgences à Kigali.',
      clinicTitle: 'Le Cabinet',
      visitTitle: 'Nous trouver',
      chatBtn: 'Discuter sur WhatsApp',
      chatMsg: 'Bonjour Unique Dental Clinic, je souhaite prendre rendez-vous.',
      rights: 'Tous droits réservés.',
      bottomLine: 'KN 102 St, Kigali, Rwanda · Ouvert 24h/24',
    },
  },
};

export function detectBotCategory(input: string): BotCategory {
  const q = input.trim().toLowerCase();

  // Emergency / pain (EN, RW, FR)
  if (
    /toothache|pain|swell|swollen|bleed|blood|broken|crack|knocked|urgent|emergency|night|24|hurt|abscess|infection|pus|throbbing|uburibwe|ndababara|kubabara|kubyimba|byimbye|maraso|ryavunitse|vunitse|ihutirwa|byihutirwa|nijoro|gicuku|douleur|rage|gonfle|saigne|cass[eé]|urgence|nuit|mal aux dents|mal de dent|abc[eè]s/.test(
      q,
    )
  ) {
    return 'emergency';
  }

  // Cleaning / whitening (EN, RW, FR)
  if (
    /clean|scale|scaling|polish|tartar|plaque|checkup|check-up|exam|hygiene|gum|bad breath|whiten|bright|stain|cosmetic|veneer|koza|isuku|kucyesha|gucyesha|kwera|ishinya|isuzuma|gusuzuma|d[eé]tartrage|nettoy|poliss|tartre|blanchi|sourie|est[h]?[eé]tique|bilan|gencive/.test(
      q,
    )
  ) {
    return 'cleaning';
  }

  // Braces / orthodontics (EN, RW, FR)
  if (
    /brace|ortho|align|crooked|gap|retainer|wire|bracket|overbite|kuboneza|kuringaniza|inshuro|bague|orthodont|aligne|appareil/.test(
      q,
    )
  ) {
    return 'braces';
  }

  // Restorative (EN, RW, FR)
  if (
    /fill|cavity|decay|hole|root canal|extract|remove|wisdom|crown|bridge|implant|denture|missing|kuziba|umwenge|imizi|gukura|kurandura|insimburangingo|carie|canal|d[eé]vitalis|extract|arrach|couronne|proth[eè]se|plombage/.test(
      q,
    )
  ) {
    return 'restorative';
  }

  // Pediatric / family (EN, RW, FR)
  if (
    /kid|child|baby|son|daughter|toddler|pediatric|family|school|milk tooth|umwana|abana|umuryango|uruhinja|enfant|b[eé]b[eé]|p[eé]diatri|famille|fils|fille/.test(
      q,
    )
  ) {
    return 'pediatric';
  }

  // Insurance / payment / pricing (EN, RW, FR)
  if (
    /insur|cover|rssb|mmi|radiant|britam|sanlam|soras|prime|uap|eden|axa|card|momo|mtn|airtel|pay|payment|price|cost|how much|fee|rate|ubwishingizi|kwishyura|igiciro|ibiciro|amafaranga|angahe|ikarita|assur|paiement|payer|tarif|prix|combien|carte|mutuelle|co[uû]t/.test(
      q,
    )
  ) {
    return 'insurance';
  }

  // Location / hours (EN, RW, FR)
  if (
    /where|location|address|map|direction|kn 102|kigali|hour|open|time|weekend|sunday|saturday|close|park|hehe|aderesi|ikarita|icyerekezo|amasaha|mufungura|mufunga|weekend|cyumweru|adresse|horaire|ouvert|ferme|dimanche|samedi|o[uù]|itin[eé]raire|plan/.test(
      q,
    )
  ) {
    return 'location';
  }

  return 'general';
}
