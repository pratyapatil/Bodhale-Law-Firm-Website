import { siteConfig, getWhatsAppUrl, getTelUrl, getMailtoUrl } from "@/config/site";

export interface FirmInfo {
  name: string;
  tagline: string;
  location: string;
  address: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappUrl: string;
  email: string;
  mailtoUrl: string;
  telUrl: string;
  workingHours: string;
  barEnrollment: string;
  experienceYears: string;
  jurisdictions: string;
}

export interface HeroData {
  headline: string;
  subhead: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA: { label: string; href: string };
  credibilityBadge: string;
}

export interface CredibilityItem {
  label: string;
  value: string;
}

export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  iconName: 'Landmark' | 'Scale' | 'Building2' | 'Gavel';
  details: string[];
}

export interface ProcessStep {
  tabId: string;
  number: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialization: string;
  placeholderLabel: string;
  imagePath?: string;
  bioStub: string;
  barNumber: string;
}

export interface FeaturedMatterStep {
  tabId: string;
  number: string;
  stepTitle: string;
  detail: string;
}

export interface FeaturedMatter {
  title: string;
  category: string;
  notice: string;
  matterName: string;
  description: string;
  flow: FeaturedMatterStep[];
}

export interface ApproachPrinciple {
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteContent {
  firmInfo: FirmInfo;
  hero: HeroData;
  credibilityStrip: CredibilityItem[];
  positioning: {
    title: string;
    content: string[];
  };
  practiceAreas: {
    items: PracticeArea[];
  };
  personalStakes: {
    badge: string;
    title: string;
    narrative: string;
    flow: ProcessStep[];
  };
  team: {
    title: string;
    subtitle: string;
    members: TeamMember[];
  };
  featuredMatter: FeaturedMatter;
  approach: {
    title: string;
    subtitle: string;
    principles: ApproachPrinciple[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: FAQItem[];
  };
  consultation: {
    title: string;
    subtitle: string;
    primaryCTA: string;
    secondaryCTA: string;
    disclaimer: string;
  };
  barCouncilNotice: string;
  legalDisclaimer: string;
}

export const siteContent: SiteContent = {
  firmInfo: {
    name: siteConfig.firmName,
    tagline: siteConfig.tagline,
    location: "Pune, Maharashtra",
    address: siteConfig.officeAddress,
    phoneDisplay: siteConfig.phoneDisplay,
    phoneRaw: siteConfig.phoneRaw,
    whatsappUrl: getWhatsAppUrl(),
    email: siteConfig.contactEmail,
    mailtoUrl: getMailtoUrl("Legal Inquiry — Bodhale"),
    telUrl: getTelUrl(),
    workingHours: siteConfig.workingHours,
    barEnrollment: "Bar Council of Maharashtra & Goa | Reg. No. MAH/XXXX/XXXX",
    experienceYears: "18+ Years of Focused Practice in Pune",
    jurisdictions: "Bombay High Court, District & Sessions Courts, Revenue Authorities & Tribunals",
  },

  hero: {
    headline: "When Your Rights Are at Stake, Experience Matters.",
    subhead: "Focused legal representation and counsel across litigation, property and land-related matters in Maharashtra.",
    primaryCTA: {
      label: "Discuss Your Matter",
      href: "#contact",
    },
    secondaryCTA: {
      label: "Explore Our Practice",
      href: "#practice",
    },
    credibilityBadge: "Bar Council of Maharashtra & Goa • Shivajinagar, Pune",
  },

  credibilityStrip: [
    {
      label: "BAR ENROLLMENT",
      value: "Bar Council of Maharashtra & Goa",
    },
    {
      label: "PRACTICE BASE",
      value: "Shivajinagar, Pune (18+ Yrs)",
    },
    {
      label: "PRIMARY JURISDICTIONS",
      value: "Bombay High Court & District Courts",
    },
    {
      label: "CORE PRACTICE",
      value: "Litigation & Land Disputes",
    },
  ],

  positioning: {
    title: "Law, Advocacy & Representation",
    content: [
      "Bodhale is a specialized legal practice based in Pune, dedicated to protecting the rights, title, and assets of individuals, landowners, and institutions across Maharashtra.",
      "We bring rigorous legal scrutiny, procedural mastery, and direct, candid advice to complex litigation and high-stakes property matters.",
      "Every matter receives direct partner-level attention and trial-tested strategy from initial document audit through final court decree."
    ],
  },

  practiceAreas: {
    items: [
      {
        id: "land-property",
        title: "Land & Property Matters",
        description: "Title verification, land acquisition disputes, boundary conflicts, ancestral property division, and revenue court litigation.",
        iconName: "Building2",
        details: [
          "Title Search & Due Diligence",
          "Revenue Court Proceedings (RTS / 7-12 / 6-D)",
          "Land Acquisition Compensation Objections",
          "Ancestral Partition Suits & Demarcation"
        ]
      },
      {
        id: "civil-litigation",
        title: "Civil Litigation",
        description: "High-value commercial disputes, contract enforcement, injunction applications, and recovery proceedings before Civil Courts.",
        iconName: "Scale",
        details: [
          "Specific Performance Suits",
          "Property Injunctions & Temporary Stay Orders",
          "Contractual Breach Litigation",
          "Execution Proceedings & Decree Enforcement"
        ]
      },
      {
        id: "government-regulatory",
        title: "Government & Regulatory Matters",
        description: "Writs, administrative appeals, land-use zoning permissions, municipal compliance, and state agency regulatory challenges.",
        iconName: "Landmark",
        details: [
          "High Court Writ Petitions (Articles 226 & 227)",
          "Town Planning & Land Conversion Approvals",
          "Appeals before Collector & Divisional Commissioner",
          "Government Notice Responses & Administrative Defense"
        ]
      },
      {
        id: "court-representation",
        title: "Litigation & Court Representation",
        description: "Trial court advocacy, appellate litigation, draft petitions, and oral arguments before District Courts and Bombay High Court.",
        iconName: "Gavel",
        details: [
          "District & Sessions Court Trial Advocacy",
          "Bombay High Court Appeals & Revisions",
          "Arbitration & Formal Dispute Resolution",
          "Ex-Parte Interim Relief & Urgent Applications"
        ]
      }
    ]
  },

  personalStakes: {
    badge: "HOW WE WORK",
    title: "When the Stakes Are Personal",
    narrative: "Legal disputes in land and litigation are rarely abstract—they involve family legacies, hard-earned capital, and personal peace of mind. We approach every case with the seriousness and discretion it demands, guiding clients step-by-step from initial fact gathering through court decree.",
    flow: [
      {
        tabId: "01 — MATTER",
        number: "01",
        title: "Matter Intake & Risk Assessment",
        description: "Confidential review of your situation to identify immediate legal risks, statutory limitation periods, and initial protective remedies available under Maharashtra laws."
      },
      {
        tabId: "02 — FACTS & DOCUMENTS",
        number: "02",
        title: "Document Scrutiny & Fact Audit",
        description: "Exhaustive physical and historical verification of title deeds, revenue extracts (7/12, 6/D mutation entries), sanction plans, and prior legal notices."
      },
      {
        tabId: "03 — LEGAL POSITION",
        number: "03",
        title: "Legal Position Framing",
        description: "Establishing robust legal grounds under the Maharashtra Land Revenue Code, Code of Civil Procedure, and relevant Apex Court & High Court precedents."
      },
      {
        tabId: "04 — STRATEGY",
        number: "04",
        title: "Strategic Litigation Plan",
        description: "Developing a clear courtroom roadmap—securing immediate interim protection (stay orders/injunctions) while positioning for negotiation or full trial."
      },
      {
        tabId: "05 — REPRESENTATION",
        number: "05",
        title: "Courtroom Advocacy",
        description: "Rigorous presentation of arguments, examination of witnesses, and written pleadings before Trial Courts, Appellate Benches, and Revenue Tribunals."
      }
    ]
  },

  team: {
    title: "The Bodhale Team",
    subtitle: "Dedicated advocates committed to rigorous legal strategy, meticulous drafting, and partner-led client counsel.",
    members: [
      {
        id: "adv-senior-partner",
        name: "Adv. Bodhale",
        role: "Managing Partner & Senior Trial Counsel",
        experience: "20+ Years Practice",
        specialization: "Civil Litigation, High Court Writs & Complex Land Matters",
        placeholderLabel: "[Portrait — Adv. Partner Name]",
        imagePath: "/images/bodhale_sir.jpeg",
        bioStub: "Specializes in high-stakes civil litigation, constitutional writ jurisdiction, and large-scale land disputes across Pune and the Bombay High Court.",
        barNumber: "MAH/XXXX/2004"
      },
      {
        id: "adv-revenue-partner",
        name: "Adv. Akshay Bodhale",
        role: "Partner — Revenue & Property Practice",
        experience: "14+ Years Practice",
        specialization: "Land Acquisition, Title Due Diligence & Revenue Appeals",
        placeholderLabel: "[Portrait — Adv. Associate Partner]",
        imagePath: "/images/akshay_bodhale.jpeg",
        bioStub: "Extensive practice before Collectorate Courts, Divisional Revenue Commissioners, Land Tribunals, and Civil Courts.",
        barNumber: "MAH/YYYY/2010"
      },
      {
        id: "adv-litigation-associate",
        name: "Adv. [Senior Associate]",
        role: "Senior Associate — Court Advocacy",
        experience: "8+ Years Practice",
        specialization: "Commercial Disputes & Injunction Proceedings",
        placeholderLabel: "[Portrait — Adv. Senior Associate]",
        bioStub: "Focuses on trial preparation, legal drafting, urgent ex-parte interim applications, and statutory compliance matters.",
        barNumber: "MAH/ZZZZ/2016"
      }
    ]
  },

  featuredMatter: {
    title: "Featured Matter Scenario",
    category: "Anonymized Case Representation",
    notice: "Anonymized case-type narrative. In accordance with Bar Council of India guidelines, no real client names or specific case details are disclosed.",
    matterName: "Land Acquisition & Property Rights",
    description: "Representing private landowners in complex compulsory land acquisition proceedings, defending rightful market valuation and contesting statutory procedural lapses.",
    flow: [
      {
        tabId: "01 — MATTER",
        number: "01",
        stepTitle: "Compulsory Acquisition Notice",
        detail: "Intervention following public infrastructure acquisition notification under Land Acquisition Act provisions."
      },
      {
        tabId: "02 — ACQUISITION PROCEEDINGS",
        number: "02",
        stepTitle: "Valuation & Objection Filing",
        detail: "Filing comprehensive statutory objections against understated land valuation and improper boundary demarcation."
      },
      {
        tabId: "03 — LEGAL REVIEW",
        number: "03",
        stepTitle: "High Court Writ Petition",
        detail: "Challenging procedural irregularities and securing interim protective orders to safeguard landowner possession."
      },
      {
        tabId: "04 — REPRESENTATION",
        number: "04",
        stepTitle: "Enhanced Compensation Award",
        detail: "Successfully advocating for fair market value determination, interest accrual, and statutory rehabilitation benefits."
      }
    ]
  },

  approach: {
    title: "Our Approach",
    subtitle: "Four core principles that govern how we evaluate, prepare, and argue every legal matter.",
    principles: [
      {
        title: "Strategic",
        description: "We analyze short-term court remedies alongside long-term personal and financial outcomes before filing any action."
      },
      {
        title: "Thorough",
        description: "Every land record, title chain, and statutory clause is scrutinized exhaustively to prevent surprises in trial."
      },
      {
        title: "Direct",
        description: "We provide clear, honest assessments of merits and legal risks without sugarcoating or false expectations."
      },
      {
        title: "Focused",
        description: "Direct partner involvement ensures your matter receives focused legal intellect and tailored trial execution."
      }
    ]
  },

  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Addressing common questions and initial consultation considerations.",
    items: [
      {
        id: "faq-1",
        question: "What happens in an initial legal consultation?",
        answer: "During your initial consultation, we review your key legal documents, evaluate timelines and statutory limitations, and outline actionable options under Maharashtra laws. You receive a candid assessment of legal merits and clear next steps."
      },
      {
        id: "faq-2",
        question: "Do you handle legal matters outside Pune district?",
        answer: "Yes. While our primary office is in Shivajinagar, Pune, we regularly represent clients across Maharashtra, including the Bombay High Court (Mumbai), regional appellate benches, and Revenue Commissioners in neighboring districts."
      },
      {
        id: "faq-3",
        question: "How is client confidentiality handled?",
        answer: "Client confidentiality is strictly protected under Section 126 of the Indian Evidence Act and Bar Council of India rules. All discussions, document reviews, and strategic communications remain completely privileged."
      },
      {
        id: "faq-4",
        question: "What documents should I bring for a land or property dispute consultation?",
        answer: "Please bring relevant title deeds, recent 7/12 extracts, property card / 6-D mutation entries, site maps or demarcation receipts, formal notices received or sent, and any previous court orders."
      },
      {
        id: "faq-5",
        question: "How can I submit a legal query or schedule a consultation?",
        answer: "You can submit a legal query through our online form on the Contact section of this website, or reach us directly via WhatsApp or telephone during working hours. All initial inquiries are treated as confidential."
      }
    ]
  },

  consultation: {
    title: "Have a legal matter that requires careful attention?",
    subtitle: "Submit a confidential inquiry or reach out directly to our advocacy team in Shivajinagar, Pune.",
    primaryCTA: "Submit a Legal Query",
    secondaryCTA: `Call Direct: ${siteConfig.phoneDisplay}`,
    disclaimer: "Submitting an inquiry does not create a lawyer-client relationship. A member of our team will review your query and respond during working hours.",
  },

  barCouncilNotice: "As per the rules of the Bar Council of India, advocates and law practices are restricted from soliciting work or advertising. This website is an informational resource and does not constitute a legal advertisement or public solicitation. The information provided is for general awareness and should not be construed as legal advice.",

  legalDisclaimer: "Disclaimer: The information on this website is provided for general informational purposes only and should not be construed as legal advice. Submitting an inquiry through this website does not create an attorney-client relationship. Results in prior matters do not guarantee similar outcomes. Please consult directly with our advocates for advice specific to your legal situation.",
};
