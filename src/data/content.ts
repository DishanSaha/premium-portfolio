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
  name: "[YOUR NAME]",
  seo: {
    title: "[YOUR NAME] – Digital Marketer",
    description:
      "Paid media, SEO and content strategy for brands that want results they can track.",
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
    eyebrow: "DIGITAL MARKETER",
    heading: "I turn attention into measurable growth.",
    highlight: "measurable growth",
    subtext:
      "Paid media, SEO and content strategy for brands that want results they can track. [One line about who you help and where you're based.]",
    primaryCta: { label: "View My Work", href: "#work" },
    secondaryCta: { label: "Let's Talk", href: "#contact" },
  },
  about: {
    heading: "A Little About Me",
    paragraphs: [
      "[Who you are and how you got into digital marketing.]",
      "[What you love about the work and what kind of brands you want to help.]",
    ],
    facts: [
      "Based in [City]",
      "[X] years of experience",
      "[X]+ campaigns managed",
    ],
    photo: {
      src: "/profile-photo.jpg",
      alt: "[Your profile photo]",
    },
    cvCta: { label: "Download CV", href: "/cv.pdf", download: true },
  },
  services: {
    heading: "What I do",
    items: [
      {
        title: "Paid Social & Search",
        description:
          "Campaigns on Meta, Google and LinkedIn built around clear cost-per-result targets.",
      },
      {
        title: "SEO & Content",
        description:
          "Keyword strategy, on-page fixes and content that ranks and converts.",
      },
      {
        title: "Email & Automation",
        description:
          "Lifecycle flows that nurture leads and bring customers back.",
      },
      {
        title: "Analytics & Reporting",
        description:
          "Tracking setup and dashboards that show what's actually working.",
      },
    ],
  },
  caseStudies: {
    heading: "Selected work",
    items: [
      {
        label: "[Client] · Paid social",
        title: "[Campaign name]",
        description:
          "[The challenge, what you did, and the outcome in two sentences.]",
        metric: "[+XX% ROAS]",
      },
      {
        label: "[Client] · SEO",
        title: "[Project name]",
        description:
          "[The challenge, what you did, and the outcome in two sentences.]",
        metric: "[+XX% traffic]",
      },
      {
        label: "[Client] · Email",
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
        qualification: "[Degree name]",
        institution: "[University name]",
        period: "[Year] – [Year]",
      },
      {
        qualification: "[Course or diploma]",
        institution: "[Institution]",
        period: "[Year]",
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
      "Google Ads",
      "Meta Ads Manager",
      "GA4",
      "Google Search Console",
      "Semrush",
      "HubSpot",
      "Mailchimp",
      "Canva",
    ],
  },
  contact: {
    heading: "Let's Grow Something Together.",
    text: "Tell me about your brand and I'll reply within [X] days.",
    links: [
      {
        label: "Email",
        href: "mailto:[YOUR-EMAIL]",
        variant: "primary",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/[YOUR-PROFILE]",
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
