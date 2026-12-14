export type Language = 'en' | 'bn';
export type ThemeMode = 'dark' | 'light';

export interface NavItem {
  id: string;
  href: string;
  label: Record<Language, string>;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', href: '#home', label: { en: 'Home', bn: 'হোম' } },
  { id: 'about', href: '#about', label: { en: 'About Me', bn: 'আমার সম্পর্কে' } },
  { id: 'education', href: '#education', label: { en: 'Education', bn: 'শিক্ষা' } },
  { id: 'experience', href: '#experience', label: { en: 'Experience', bn: 'অভিজ্ঞতা' } },
  { id: 'skills', href: '#skills', label: { en: 'Skills', bn: 'দক্ষতা' } },
  { id: 'projects', href: '#projects', label: { en: 'Projects', bn: 'প্রজেক্ট' } },
  {
    id: 'training-membership',
    href: '#training-membership',
    label: { en: 'Training & Membership', bn: 'প্রশিক্ষণ ও সদস্যপদ' },
  },
  { id: 'contact', href: '#contact', label: { en: 'Contact', bn: 'যোগাযোগ' } },
];

export const HEADER_COPY: Record<
  Language,
  {
    brandName: string;
    skipToContent: string;
    navAriaLabel: string;
    mobileMenuTitle: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    languageGroupLabel: string;
    languageChangedAnnouncement: string;
    switchToLight: string;
    switchToDark: string;
    themeChangedToLight: string;
    themeChangedToDark: string;
    lightModeLabel: string;
    darkModeLabel: string;
  }
> = {
  en: {
    brandName: 'Bikash Bowmick',
    skipToContent: 'Skip to main content',
    navAriaLabel: 'Primary navigation',
    mobileMenuTitle: 'Navigation Menu',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close navigation menu',
    languageGroupLabel: 'Language selector',
    languageChangedAnnouncement: 'Language switched to English',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    themeChangedToLight: 'Light theme enabled',
    themeChangedToDark: 'Dark theme enabled',
    lightModeLabel: 'Light',
    darkModeLabel: 'Dark',
  },
  bn: {
    brandName: 'বিকাশ ভৌমিক',
    skipToContent: 'মূল বিষয়বস্তুতে যান',
    navAriaLabel: 'প্রধান নেভিগেশন',
    mobileMenuTitle: 'নেভিগেশন মেনু',
    openMenuLabel: 'নেভিগেশন মেনু খুলুন',
    closeMenuLabel: 'নেভিগেশন মেনু বন্ধ করুন',
    languageGroupLabel: 'ভাষা নির্বাচন',
    languageChangedAnnouncement: 'ভাষা বাংলায় পরিবর্তন করা হয়েছে',
    switchToLight: 'হালকা থিমে যান',
    switchToDark: 'ডার্ক থিমে যান',
    themeChangedToLight: 'হালকা থিম চালু হয়েছে',
    themeChangedToDark: 'ডার্ক থিম চালু হয়েছে',
    lightModeLabel: 'হালকা',
    darkModeLabel: 'ডার্ক',
  },
};

export const PORTFOLIO_SECTIONS = {
  en: {
    hero: {
      location: 'Chittagong, Bangladesh',
      name: 'Bikash Bowmick',
      title: 'IE Motivator | Textile Engineering Student | Web Development Enthusiast',
      intro:
        'Passionate about Industrial Engineering, garment manufacturing, production efficiency, and method improvement—while building practical web tools in my free time.',
      ctaAbout: 'About Me',
      ctaProjects: 'View My Projects',
      socialPendingNote: 'Social links will appear once configured by the owner.',
    },
    about: {
      heading: 'About Me',
      bio: [
        'I am a Diploma in Textile Engineering student at National Polytechnic Institute (NPC), currently working as an IE Motivator at HKD Outdoor Innovation Limited.',
        'I am passionate about Industrial Engineering, garment manufacturing, production efficiency, method improvement, and continuous improvement.',
        'My primary career goal is to become a skilled Industrial Engineer. Alongside my professional career, I enjoy learning and practicing web development during my free time.',
      ],
      primaryGoalLabel: 'Primary Career Goal',
      primaryGoalValue: 'Become a skilled Industrial Engineer',
      secondaryGoalLabel: 'Technical Interest',
      secondaryGoalValue: 'Practice part-time web development in free time',
    },
    education: {
      heading: 'Education',
      records: [
        {
          qualification: 'Diploma in Textile Engineering',
          institution: 'National Polytechnic Institute (NPC)',
          detail: '5th Semester · Expected Completion: 2029',
          status: 'Currently Studying',
          statusType: 'current' as const,
        },
        {
          qualification: 'Secondary School Certificate (SSC)',
          institution: 'Chittagong Airport High School',
          detail: 'Passing Year: 2023',
          status: 'Completed',
          statusType: 'completed' as const,
        },
      ],
    },
    experience: {
      heading: 'Work Experience',
      designation: 'IE Motivator',
      company: 'HKD Outdoor Innovation Limited',
      meta: 'Industrial Engineering Department · Floor B4 · Workplace: K2, Chittagong, Bangladesh · Joined: 18 June 2026',
      status: 'Currently Working',
      responsibilitiesTitle: 'Key Responsibilities',
      responsibilities: [
        'Operator Motivation',
        'Production Efficiency Improvement',
        'Time Study & Method Study',
        'Line Balancing',
        'Production Monitoring',
        'Bottleneck Identification',
        'Industrial Engineering Activities',
      ],
    },
    skills: {
      heading: 'Skills & Expertise',
      ieTitle: 'Industrial Engineering Skills',
      ieSkills: [
        'Time Study',
        'Method Study',
        'SMV/SAM Analysis',
        'Line Balancing',
        'Production Efficiency',
        'Bottleneck Analysis',
        'Workstation Layout',
        'Production Monitoring',
      ],
      techTitle: 'Technical Skills',
      techSkills: ['HTML', 'CSS', 'JavaScript', 'Frontend Development', 'AI Tools'],
    },
    projects: {
      heading: 'My Projects',
      items: [
        {
          name: 'IE-Stopwatch App',
          category: 'Android Application',
          description:
            'An Industrial Engineering stopwatch application designed to support time study and related work measurement activities.',
        },
        {
          name: 'Time Task BD Website',
          category: 'Website',
          description: 'Description to be added by administrator.',
        },
        {
          name: 'Prokhik App',
          category: 'Application',
          description: 'Description to be added by administrator.',
        },
      ],
    },
    trainingMembership: {
      heading: 'Training & Membership',
      trainingTitle: 'Training & Learning',
      course: 'Digital Marketing',
      platform: 'DigiLearner',
      platformUrl: 'https://digilearner.net/',
      certStatus: 'Certificate Status: Not Confirmed',
      membershipTitle: 'Membership & Activities',
      organization: 'Bangladesh Ansar & VDP',
      membershipType: 'Town Defence Party (TDP)',
      membershipStatus: 'Registered Member',
      portalUrl: 'https://avmis.ansarvdp.gov.bd/',
      visitPortal: 'Official Portal',
    },
    contact: {
      heading: 'Contact',
      subtitle: 'Direct channels for recruiters, Industrial Engineering contacts, and web collaboration.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      whatsappAction: 'Message on WhatsApp',
      locationLabel: 'Location',
      locationValue: 'Chittagong, Bangladesh',
      backToTop: 'Back to top',
    },
  },
  bn: {
    hero: {
      location: 'চট্টগ্রাম, বাংলাদেশ',
      name: 'বিকাশ ভৌমিক',
      title: 'আইই মোটিভেটর | টেক্সটাইল ইঞ্জিনিয়ারিং শিক্ষার্থী | ওয়েব ডেভেলপমেন্ট আগ্রহী',
      intro:
        'ইন্ডাস্ট্রিয়াল ইঞ্জিনিয়ারিং, গার্মেন্টস উৎপাদন দক্ষতা এবং মেথড উন্নয়নে আগ্রহী—পাশাপাশি অবসর সময়ে ব্যবহারিক ওয়েব ডেভেলপমেন্ট চর্চা করছি।',
      ctaAbout: 'আমার সম্পর্কে',
      ctaProjects: 'প্রজেক্ট দেখুন',
      socialPendingNote: 'অ্যাডমিন প্যানেল থেকে লিংক যুক্ত করলে সোশ্যাল আইকন প্রদর্শিত হবে।',
    },
    about: {
      heading: 'আমার সম্পর্কে',
      bio: [
        'আমি ন্যাশনাল পলিটেকনিক ইনস্টিটিউট (NPC)-এর ডিপ্লোমা ইন টেক্সটাইল ইঞ্জিনিয়ারিংয়ের শিক্ষার্থী এবং বর্তমানে HKD Outdoor Innovation Limited-এ আইই মোটিভেটর হিসেবে কর্মরত।',
        'ইন্ডাস্ট্রিয়াল ইঞ্জিনিয়ারিং, গার্মেন্টস ম্যানুফ্যাকচারিং, উৎপাদন দক্ষতা, মেথড উন্নয়ন এবং ধারাবাহিক উন্নয়নে আমার বিশেষ আগ্রহ রয়েছে।',
        'আমার প্রধান লক্ষ্য একজন দক্ষ ইন্ডাস্ট্রিয়াল ইঞ্জিনিয়ার হওয়া। পাশাপাশি অবসর সময়ে আমি ওয়েব ডেভেলপমেন্ট শিখি ও চর্চা করি।',
      ],
      primaryGoalLabel: 'প্রধান ক্যারিয়ার লক্ষ্য',
      primaryGoalValue: 'একজন দক্ষ ইন্ডাস্ট্রিয়াল ইঞ্জিনিয়ার হওয়া',
      secondaryGoalLabel: 'প্রযুক্তিগত আগ্রহ',
      secondaryGoalValue: 'অবসর সময়ে পার্ট-টাইম ওয়েব ডেভেলপমেন্ট চর্চা',
    },
    education: {
      heading: 'শিক্ষা',
      records: [
        {
          qualification: 'ডিপ্লোমা ইন টেক্সটাইল ইঞ্জিনিয়ারিং',
          institution: 'ন্যাশনাল পলিটেকনিক ইনস্টিটিউট (NPC)',
          detail: '৫ম সেমিস্টার · সম্ভাব্য সমাপ্তি: ২০২৯',
          status: 'অধ্যয়নরত',
          statusType: 'current' as const,
        },
        {
          qualification: 'মাধ্যমিক স্কুল সার্টিফিকেট (SSC)',
          institution: 'চট্টগ্রাম এয়ারপোর্ট হাই স্কুল',
          detail: 'পাশের সাল: ২০২৩',
          status: 'সম্পন্ন',
          statusType: 'completed' as const,
        },
      ],
    },
    experience: {
      heading: 'কাজের অভিজ্ঞতা',
      designation: 'আইই মোটিভেটর',
      company: 'HKD Outdoor Innovation Limited',
      meta: 'ইন্ডাস্ট্রিয়াল ইঞ্জিনিয়ারিং বিভাগ · ফ্লোর B4 · কর্মস্থল: K2, চট্টগ্রাম, বাংলাদেশ · যোগদান: ১৮ জুন ২০২৬',
      status: 'বর্তমানে কর্মরত',
      responsibilitiesTitle: 'মূল দায়িত্বসমূহ',
      responsibilities: [
        'অপারেটর মোটিভেশন',
        'উৎপাদন দক্ষতা উন্নয়ন',
        'টাইম স্টাডি ও মেথড স্টাডি',
        'লাইন ব্যালেন্সিং',
        'উৎপাদন পর্যবেক্ষণ',
        'বটলনেক শনাক্তকরণ',
        'ইন্ডাস্ট্রিয়াল ইঞ্জিনিয়ারিং কার্যক্রম',
      ],
    },
    skills: {
      heading: 'দক্ষতা ও অভিজ্ঞতা',
      ieTitle: 'ইন্ডাস্ট্রিয়াল ইঞ্জিনিয়ারিং দক্ষতা',
      ieSkills: [
        'টাইম স্টাডি',
        'মেথড স্টাডি',
        'SMV/SAM বিশ্লেষণ',
        'লাইন ব্যালেন্সিং',
        'উৎপাদন দক্ষতা',
        'বটলনেক বিশ্লেষণ',
        'ওয়ার্কস্টেশন লেআউট',
        'উৎপাদন পর্যবেক্ষণ',
      ],
      techTitle: 'টেকনিক্যাল দক্ষতা',
      techSkills: ['HTML', 'CSS', 'JavaScript', 'ফ্রন্টএন্ড ডেভেলপমেন্ট', 'AI টুলস'],
    },
    projects: {
      heading: 'আমার প্রজেক্টসমূহ',
      items: [
        {
          name: 'IE-Stopwatch App',
          category: 'অ্যান্ড্রয়েড অ্যাপ্লিকেশন',
          description:
            'টাইম স্টাডি এবং সংশ্লিষ্ট ওয়ার্ক মেজারমেন্ট কার্যক্রমে সহায়তার জন্য তৈরি একটি ইন্ডাস্ট্রিয়াল ইঞ্জিনিয়ারিং স্টপওয়াচ অ্যাপ্লিকেশন।',
        },
        {
          name: 'Time Task BD Website',
          category: 'ওয়েবসাইট',
          description: 'বিবরণ পরবর্তীতে অ্যাডমিনিস্ট্রেটর দ্বারা যুক্ত করা হবে।',
        },
        {
          name: 'Prokhik App',
          category: 'অ্যাপ্লিকেশন',
          description: 'বিবরণ পরবর্তীতে অ্যাডমিনিস্ট্রেটর দ্বারা যুক্ত করা হবে।',
        },
      ],
    },
    trainingMembership: {
      heading: 'প্রশিক্ষণ ও সদস্যপদ',
      trainingTitle: 'প্রশিক্ষণ ও শিক্ষা',
      course: 'ডিজিটাল মার্কেটিং',
      platform: 'DigiLearner',
      platformUrl: 'https://digilearner.net/',
      certStatus: 'সনদের অবস্থা: এখনো নিশ্চিত নয়',
      membershipTitle: 'সদস্যপদ ও কার্যক্রম',
      organization: 'বাংলাদেশ আনসার ও ভিডিপি',
      membershipType: 'টাউন ডিফেন্স পার্টি (TDP)',
      membershipStatus: 'নিবন্ধিত সদস্য',
      portalUrl: 'https://avmis.ansarvdp.gov.bd/',
      visitPortal: 'অফিশিয়াল পোর্টাল',
    },
    contact: {
      heading: 'যোগাযোগ',
      subtitle: 'নিয়োগদাতা, ইন্ডাস্ট্রিয়াল ইঞ্জিনিয়ারিং এবং ওয়েব ডেভেলপমেন্ট যোগাযোগের মাধ্যম।',
      emailLabel: 'ইমেইল',
      phoneLabel: 'ফোন',
      whatsappLabel: 'হোয়াটসঅ্যাপ',
      whatsappAction: 'হোয়াটসঅ্যাপে বার্তা পাঠান',
      locationLabel: 'অবস্থান',
      locationValue: 'চট্টগ্রাম, বাংলাদেশ',
      backToTop: 'উপরে ফিরে যান',
    },
  },
};
