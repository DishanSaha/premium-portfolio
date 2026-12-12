export type NavLink = {
  label: string;
  href: string;
};

export type CallToAction = {
  label: string;
  href: string;
  external?: boolean;
  download?: boolean;
};

export type Service = {
  title: string;
  description: string;
};

export type CaseStudy = {
  label: string;
  title: string;
  description: string;
  metric: string;
};

export type Tool = string;

export type ContactLink = CallToAction & {
  variant?: "primary" | "link";
};

export type AboutContent = {
  heading: string;
  paragraphs: string[];
  facts: string[];
  photo: {
    src: string;
    alt: string;
  };
  cvCta: CallToAction;
};

export type EducationEntry = {
  qualification: string;
  institution: string;
  period: string;
};

export type AchievementIcon = "award" | "badge-check" | "trophy" | "star";

export type Achievement = {
  icon: AchievementIcon;
  title: string;
  year: string;
};

export type SiteContent = {
  name: string;
  seo: {
    title: string;
    description: string;
  };
  nav: NavLink[];
  hero: {
    eyebrow: string;
    heading: string;
    highlight: string;
    subtext: string;
    primaryCta: CallToAction;
    secondaryCta: CallToAction;
  };
  about: AboutContent;
  services: {
    heading: string;
    items: Service[];
  };
  caseStudies: {
    heading: string;
    items: CaseStudy[];
  };
  education: {
    sectionHeading: string;
    heading: string;
    items: EducationEntry[];
  };
  achievements: {
    heading: string;
    items: Achievement[];
  };
  tools: {
    heading: string;
    items: Tool[];
  };
  contact: {
    heading: string;
    text: string;
    links: ContactLink[];
  };
};

/**
 * Every piece of copy on the site lives here.
 * Replace the [bracketed] placeholders with your own details before launch.
 */
export const siteContent = {
  name: "Siam Mia",
  seo: {
    title: "Siam Mia – Digital Marketing Executive",
    description:
      "Meta and Google Ads, tracking setup and content strategy for brands that want results they can track.",
  },
  nav: [
    { label: "Home", href: "#top" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Education", href: "#education" },
    { label: "Tools", href: "#tools" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "Digital Marketing Executive",
    heading: "I turn attention into measurable growth.",
    highlight: "measurable growth",
    subtext:
      "I help small businesses, startups, and growing brands in Bangladesh reach the right audience through data-driven digital marketing, paid advertising, and performance tracking.",
    primaryCta: { label: "View My Work", href: "#work" },
    secondaryCta: { label: "Let's Talk", href: "#contact" },
  },
  about: {
    heading: "A Little About Me",
    paragraphs: [
      "I'm Siam Mia, a digital marketing executive focused on paid media and tracking. I run Meta and Google Ads campaigns and set up the measurement — GA4, Google Tag Manager, Meta Pixel and conversion tracking — so performance is clear.",
      "My work covers campaign setup and optimization, social media marketing, content strategy, and marketing research and planning, supported by browser-side and server-side tracking.",
    ],
    facts: [
      "Narsingdi,Dhaka,Bangladesh",
      "1+ years of experience",
      "5+ campaigns managed",
    ],
    photo: {
      src: "/profile-photo.jpg",
      alt: "Portrait of Siam Mia",
    },
    cvCta: { label: "Download CV", href: "/cv.pdf", download: true },
  },
  services: {
    heading: "What I do",
    items: [
      {
        title: "Meta Ads (Facebook & Instagram)",
        description:
          "Campaigns on Facebook and Instagram built around clear cost-per-result targets, with Meta Pixel setup and conversion tracking.",
      },
      {
        title: "Google Ads (Search, Display, Video & Performance Max)",
        description:
          "Campaign setup and optimization across Search, Display, Video and Performance Max, measured with Google Analytics 4 and Google Tag Manager.",
      },
      {
        title: "Social Media & Content Strategy",
        description:
          "Social media marketing, content strategy, campaign setup and optimization concepts, and marketing research and planning.",
      },
      {
        title: "Tracking & Analytics Setup",
        description:
          "GA4 and GTM setup, Meta Pixel, conversion tracking, and browser-side and server-side tracking — reported clearly in Google Data Studio.",
      },
    ],
  },
  caseStudies: {
    heading: "Selected work",
    items: [
      {
        label: "[Client] · Meta Ads",
        title: "[Campaign name]",
        description:
          "[The challenge, what you did, and the outcome in two sentences.]",
        metric: "[+XX% ROAS]",
      },
      {
        label: "[Client] · Google Ads",
        title: "[Project name]",
        description:
          "[The challenge, what you did, and the outcome in two sentences.]",
        metric: "[+XX% traffic]",
      },
      {
        label: "[Client] · Tracking",
        title: "[Project name]",
        description:
          "[The challenge, what you did, and the outcome in two sentences.]",
        metric: "[XX% open rate]",
      },
    ],
  },
  education: {
    sectionHeading: "Education & Achievements",
    heading: "Education",
    items: [
      {
        qualification: "Bachelor of Arts (B.A)",
        institution: "National University, Bangladesh",
        period: "2026",
      },
      {
        qualification: "Higher Secondary Certificate (HSC)",
        institution: "Govt Shahid Asad College, Narsingdi",
        period: "2020",
      },
      {
        qualification: "Secondary School Certificate (SSC)",
        institution: "SatirPara K.K. Institutions School & College",
        period: "2018",
      },
    ],
  },
  achievements: {
    heading: "Certifications & Achievements",
    items: [
      {
        icon: "award",
        title: "[Google Ads Certification]",
        year: "[Year]",
      },
      {
        icon: "badge-check",
        title: "[Google Analytics (GA4) Certification]",
        year: "[Year]",
      },
      {
        icon: "trophy",
        title: "[HubSpot Content Marketing Certification]",
        year: "[Year]",
      },
      {
        icon: "star",
        title: "[Award or achievement]",
        year: "[Year]",
      },
    ],
  },
  tools: {
    heading: "Tools I use",
    items: [
      "Meta Ads Manager",
      "Google Ads",
      "Google Merchant Center (GMC)",
      "Google Tag Manager (GTM)",
      "Google Analytics 4 (GA4)",
      "Google Data Studio",
      "Canva",
      "Google Sheets",
      "Google Docs",
    ],
  },
  contact: {
    heading: "Let's Grow Something Together.",
    text: "Tell me about your brand and I'll reply within 2 days.",
    links: [
      {
        label: "Email",
        href: "mailto:siammia885@gmail.com",
        variant: "primary",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/siam-mia/",
        external: true,
        variant: "link",
      },
      {
        label: "Download CV",
        href: "/cv.pdf",
        download: true,
        variant: "link",
      },
    ],
  },
} satisfies SiteContent;
