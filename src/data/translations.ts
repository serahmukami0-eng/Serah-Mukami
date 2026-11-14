export type Language = 'en' | 'sw';

export interface Translations {
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    education: string;
    attachment: string;
    experience: string;
    certificates: string;
    cv: string;
    contact: string;
    attachmentAction: string;
    languageLabel: string;
  };
  hero: {
    greeting: string;
    role: string;
    intro: string;
    badge: string;
    viewProjects: string;
    downloadCv: string;
    institutionLabel: string;
    programLabel: string;
    statusLabel: string;
    statusValue: string;
    readinessNote: string;
    replacePhoto: string;
    uploadPhotoPrompt: string;
    readyFor2027: string;
  };
  about: {
    subtitle: string;
    title: string;
    p1: string;
    p2: string;
    p3: string;
    focusTitle: string;
    focusAreas: {
      title: string;
      description: string;
    }[];
    institutionCardTitle: string;
    schoolLabel: string;
    statsTitle: string;
    stats: { label: string; value: string }[];
    verificationNote: string;
    campusPhotoTitle: string;
    campusPhotoDesc: string;
  };
  skills: {
    subtitle: string;
    title: string;
    description: string;
    allTab: string;
    skillUnitSingular: string;
    skillUnitPlural: string;
    applicationPrefix: string;
    rigorTitle: string;
    rigorDesc: string;
    rigorCta: string;
    categories: {
      category: string;
      description: string;
      skills: {
        name: string;
        description: string;
        level: string;
        useCase: string;
      }[];
    }[];
  };
  projects: {
    subtitle: string;
    title: string;
    description: string;
    addProjectBtn: string;
    featuredBadge: string;
    featuredSub: string;
    featuredIntegrationTitle: string;
    featuredIntegrationDesc: string;
    viewDetails: string;
    liveDemo: string;
    githubRepo: string;
    platformConcept: string;
    academicSectionTitle: string;
    kabarakPortfolioTag: string;
    viewAcademicDetails: string;
    statusFeatured: string;
    statusAcademic: string;
    statusComingSoon: string;
  };
  education: {
    subtitle: string;
    title: string;
    description: string;
    higherEduBadge: string;
    program: string;
    institution: string;
    location: string;
    status: string;
    period: string;
    desc: string;
    areasTitle: string;
    rigorNote: string;
    gradesPrivacyNote: string;
    secondaryTitle: string;
    secondaryPlaceholderTag: string;
    secondaryQualification: string;
    secondaryDefaultName: string;
    secondaryPeriod: string;
    secondaryDesc: string;
    secondaryNote: string;
    secondaryPersonalizePrompt: string;
  };
  attachment: {
    subtitle: string;
    title: string;
    badge: string;
    bannerTitle: string;
    quote: string;
    availability: string;
    duration: string;
    institution: string;
    contactCta: string;
    updateDetailsBtn: string;
    recordTitle: string;
    recordSubtitle: string;
    statusComingSoon: string;
    statusActive: string;
    fields: {
      organization: string;
      department: string;
      period: string;
      supervisor: string;
      responsibilities: string;
      skillsAcquired: string;
      projectsCompleted: string;
    };
    targetRolesTitle: string;
    targetRoles: string[];
    whyRecruitTitle: string;
    whyRecruitDesc: string;
    sendInquiryBtn: string;
    editNowPrompt: string;
  };
  experience: {
    subtitle: string;
    title: string;
    description: string;
    outcomesTitle: string;
    transferableNote: string;
    editPrompt: string;
  };
  certificates: {
    subtitle: string;
    title: string;
    description: string;
    addBtn: string;
    updateBtn: string;
    policyTitle: string;
    policyDesc: string;
  };
  cv: {
    subtitle: string;
    title: string;
    description: string;
    subHeader: string;
    previewTitle: string;
    previewSub: string;
    statusBadge: string;
    statusText: string;
    downloadBtn: string;
    previewBtn: string;
    exportPdfBtn: string;
    replacePrompt: string;
    uploadPdfBtn: string;
  };
  contact: {
    subtitle: string;
    title: string;
    description: string;
    infoTitle: string;
    emailLabel: string;
    phoneLabel: string;
    phoneSub: string;
    locationLabel: string;
    locationValue: string;
    locationSub: string;
    profilesTitle: string;
    responseCommitmentTitle: string;
    responseCommitmentDesc: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    namePlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendBtn: string;
    sendingBtn: string;
    directEmailClient: string;
    successTitle: string;
    successDesc: string;
    openEmailApp: string;
    sendAnother: string;
  };
  footer: {
    rights: string;
    studentTitle: string;
    verifiedBadge: string;
    backToTop: string;
  };
  qr: {
    navButton: string;
    heroButton: string;
    cvButton: string;
    footerButton: string;
    modalTitle: string;
    modalSubtitle: string;
    scanInstructions: string;
    tabQr: string;
    tabBadge: string;
    destinationLabel: string;
    destinations: {
      home: string;
      attachment: string;
      projects: string;
      skills: string;
      cv: string;
      contact: string;
    };
    customUrlToggle: string;
    customUrlPlaceholder: string;
    colorThemeLabel: string;
    colors: {
      navyGold: string;
      highContrast: string;
      kabarakBlue: string;
    };
    downloadQr: string;
    copyLink: string;
    copied: string;
    shareLink: string;
    openLink: string;
    printBadge: string;
    badgeTitle: string;
    badgeSubtitle: string;
    badgeScanHint: string;
    badgeFooter: string;
    recruiterTip: string;
  };
  search: {
    placeholder: string;
    mobilePlaceholder: string;
    quickFilterLabel: string;
    popularTags: string[];
    filterBadge: string;
    skillsMatches: string;
    projectsMatches: string;
    noResultsTitle: string;
    noResultsSkills: string;
    noResultsProjects: string;
    clearFilter: string;
    jumpToProjects: string;
    jumpToSkills: string;
    resultsSummary: string;
    pressSlashHint: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      education: "Education",
      attachment: "Attachment",
      experience: "Experience",
      certificates: "Certificates",
      cv: "CV",
      contact: "Contact",
      attachmentAction: "Attachment '27",
      languageLabel: "Language",
    },
    hero: {
      greeting: "Hi, I'm Serah Mukami",
      role: "Business Information Technology Student & Aspiring Tech Professional",
      intro: "I am a Diploma in Business Information Technology student at Kabarak University with an interest in technology, business information systems, data, and practical digital solutions. I enjoy using technology to solve real-world business problems and create useful digital experiences.",
      badge: "Open to Industrial Attachment Opportunities — 2027",
      viewProjects: "View My Projects",
      downloadCv: "Download CV",
      institutionLabel: "Institution",
      programLabel: "Program",
      statusLabel: "Status",
      statusValue: "Final Semester — 2026",
      readinessNote: "Prepared for 2027 Industrial Attachment & IT Internship Placements",
      replacePhoto: "Replace Photo",
      uploadPhotoPrompt: "Click to upload custom photo",
      readyFor2027: "Ready for 2027",
    },
    about: {
      subtitle: "Professional Profile",
      title: "About Me",
      p1: "I am currently pursuing a Diploma in Business Information Technology at Kabarak University. My studies have given me exposure to both business and information technology, allowing me to understand how technology can support organizations, improve processes, manage information, and solve business problems.",
      p2: "I am particularly interested in business technology, databases, data analysis, software applications, networking, and digital solutions.",
      p3: "I am looking forward to gaining practical industry experience through industrial attachment and continuing to develop my technical and professional skills.",
      focusTitle: "Primary Areas of Focus",
      focusAreas: [
        {
          title: "Business Technology",
          description: "Understanding how modern digital tools, ERPs, and information systems empower organizations to streamline day-to-day operations."
        },
        {
          title: "Databases & SQL",
          description: "Structuring relational schemas, maintaining data normalization, and writing queries that power organizational reporting."
        },
        {
          title: "Data Analysis",
          description: "Evaluating quantitative records and business metrics to uncover operational patterns and support leadership decisions."
        },
        {
          title: "Networking & IT Infrastructure",
          description: "Grasping fundamental LAN setups, network protocols, hardware troubleshooting, and enterprise workstation support."
        }
      ],
      institutionCardTitle: "Academic Institution",
      schoolLabel: "School of Science, Engineering & Technology / Business IT Studies",
      statsTitle: "Academic & Attachment Status",
      stats: [
        { label: "Diploma", value: "DBIT" },
        { label: "Institution", value: "Kabarak University" },
        { label: "Field", value: "Business Information Technology" },
        { label: "Attachment", value: "Seeking 2027 Opportunity" }
      ],
      verificationNote: "Official student credentials and verification letters can be provided by Kabarak University upon attachment placement request.",
      campusPhotoTitle: "Academic Environment",
      campusPhotoDesc: "Bridging Business Strategy with IT Solutions"
    },
    skills: {
      subtitle: "Technical Competencies",
      title: "Technical Skills",
      description: "Categorized technical capabilities acquired through practical coursework, laboratory assignments, and independent study in Business Information Technology at Kabarak University.",
      allTab: "All",
      skillUnitSingular: "skill area",
      skillUnitPlural: "skill areas",
      applicationPrefix: "Application",
      rigorTitle: "Pragmatic Business IT Foundation",
      rigorDesc: "Serah's coursework prioritizes how databases, networking, and software tools directly serve organizational efficiency and reporting.",
      rigorCta: "Review Attachment Preparedness",
      categories: [
        {
          category: "Business & Productivity",
          description: "Enterprise office suites and organizational productivity tools for business reporting and administrative operations.",
          skills: [
            {
              name: "Microsoft Word",
              description: "Professional business documentation, formal reports, and standardized office correspondence.",
              level: "Proficient",
              useCase: "Business reporting & documentation"
            },
            {
              name: "Microsoft Excel",
              description: "Spreadsheets, mathematical modeling, formula automation, financial calculations, and data visualization.",
              level: "Proficient",
              useCase: "Financial worksheets & numerical modeling"
            },
            {
              name: "Microsoft PowerPoint",
              description: "Executive presentation decks, technical diagrams, and structured stakeholder slide decks.",
              level: "Proficient",
              useCase: "Corporate & academic presentations"
            },
            {
              name: "Microsoft Access",
              description: "Relational database structuring, entry forms, parameter queries, and automated reporting.",
              level: "Intermediate",
              useCase: "Small-to-medium enterprise data management"
            },
            {
              name: "Computer Applications",
              description: "Operating systems management, file systems, enterprise hardware essentials, and digital utilities.",
              level: "Proficient",
              useCase: "General IT operations & office computing"
            }
          ]
        },
        {
          category: "Programming",
          description: "Software engineering logic, desktop client programming, and procedural application design.",
          skills: [
            {
              name: "VB.NET",
              description: "Event-driven programming, GUI form construction, database connections, and business logic execution.",
              level: "Academic Core",
              useCase: "Desktop business application systems"
            },
            {
              name: "Desktop Application Programming",
              description: "Component architecture, user event handlers, validation logic, and local data persistence.",
              level: "Academic Core",
              useCase: "Internal office software & records utilities"
            },
            {
              name: "C Programming Fundamentals",
              description: "Procedural logic, control flow, data structures, pointer memory awareness, and algorithm foundations.",
              level: "Foundational",
              useCase: "Algorithmic thinking & system fundamentals"
            },
            {
              name: "Web Development Fundamentals",
              description: "HTML5 semantic markup, CSS styling rules, responsive layout design, and client interactivity.",
              level: "Foundational",
              useCase: "Web information portals & UI design"
            }
          ]
        },
        {
          category: "Databases",
          description: "Relational data modeling, schema normalization, query processing, and data integrity safeguards.",
          skills: [
            {
              name: "SQL",
              description: "Structured Query Language: SELECT queries, JOIN operations, data grouping, subqueries, and table constraints.",
              level: "Intermediate",
              useCase: "Relational database querying & data extraction"
            },
            {
              name: "Database Management",
              description: "Entity-Relationship (ER) diagramming, 1NF-3NF normalization, transactional integrity, and primary/foreign key indexing.",
              level: "Academic Core",
              useCase: "Enterprise information architecture"
            },
            {
              name: "Microsoft Access",
              description: "Table schema design, multi-table relationships, parameter queries, forms, and business reporting.",
              level: "Intermediate",
              useCase: "Rapid database design & reporting"
            }
          ]
        },
        {
          category: "Networking",
          description: "Computer communication architectures, local network infrastructure, and protocols.",
          skills: [
            {
              name: "Networking Fundamentals",
              description: "OSI 7-layer model, TCP/IP protocol suite, IPv4 addressing, subnetting basics, LAN topologies, router/switch configuration concepts, and cabling.",
              level: "Academic Core",
              useCase: "Office LAN setup, connectivity & IT support"
            }
          ]
        },
        {
          category: "Data & Analytics",
          description: "Quantitative methods, business metrics evaluation, and structured decision support.",
          skills: [
            {
              name: "Data Analysis",
              description: "Descriptive statistics, data cleaning, trend identification, pivot analysis, and chart generation for business insight.",
              level: "Intermediate",
              useCase: "Business performance evaluation & metrics"
            },
            {
              name: "Business Information Systems",
              description: "Enterprise Resource Planning (ERP) concepts, Management Information Systems (MIS), Decision Support Systems (DSS), and process modeling.",
              level: "Academic Core",
              useCase: "Strategic alignment of IT with organizational goals"
            }
          ]
        }
      ]
    },
    projects: {
      subtitle: "Portfolio of Work",
      title: "Projects & Applied Solutions",
      description: "Practical applications combining Business Information Technology principles, database systems, and software solutions designed to address real-world business needs.",
      addProjectBtn: "Add Project Entry",
      featuredBadge: "Featured Project",
      featuredSub: "Business + Technology Platform",
      featuredIntegrationTitle: "Business + Tech Integration:",
      featuredIntegrationDesc: "Bizinfo Corner combines Business Information Technology concepts with digital product development to translate complex growth metrics into actionable management insight.",
      viewDetails: "View Project Details",
      liveDemo: "Live Demo (Inquiry)",
      githubRepo: "GitHub Repository",
      platformConcept: "Platform Interface Concept",
      academicSectionTitle: "Academic Projects & Coursework Systems",
      kabarakPortfolioTag: "Kabarak University DBIT Portfolio",
      viewAcademicDetails: "View Academic Details",
      statusFeatured: "Featured",
      statusAcademic: "Academic Project",
      statusComingSoon: "Coming Soon",
    },
    education: {
      subtitle: "Academic Background",
      title: "Education Timeline",
      description: "Formal qualifications bridging business administrative principles and technical computer information systems.",
      higherEduBadge: "Higher Education Qualification",
      program: "Diploma in Business Information Technology (DBIT)",
      institution: "Kabarak University",
      location: "Nakuru, Kenya",
      status: "Final Semester — 2026",
      period: "2024 – 2026",
      desc: "A dual-discipline program bridging business administration, management principles, and modern information technology infrastructure. Cultivates skills in organizational systems, software development, data management, and business analytics.",
      areasTitle: "Relevant Areas of Study",
      rigorNote: "Academic transcripts & recommendation letters provided upon attachment formal request.",
      gradesPrivacyNote: "Grades unlisted per privacy guidelines",
      secondaryTitle: "Secondary School Foundation",
      secondaryPlaceholderTag: "Customizable Placeholder",
      secondaryQualification: "Kenya Certificate of Secondary Education (KCSE)",
      secondaryDefaultName: "Secondary School (Kenya)",
      secondaryPeriod: "Pre-University",
      secondaryDesc: "Completed secondary education in Kenya, achieving foundational competence in mathematics, sciences, humanities, and languages that support subsequent studies in Business Information Technology.",
      secondaryNote: "Prepares student for quantitative and logical reasoning in IT coursework",
      secondaryPersonalizePrompt: "Click to personalize school name"
    },
    attachment: {
      subtitle: "Industry Engagement",
      title: "Industrial Attachment",
      badge: "Seeking Industrial Attachment Opportunity — 2027",
      bannerTitle: "Seeking Industrial Attachment Opportunity — 2027",
      quote: "I am seeking an opportunity to gain practical industry experience where I can apply the knowledge gained through my Diploma in Business Information Technology while learning from experienced professionals.",
      availability: "Available from: 2027 Academic Attachment Window",
      duration: "Duration: 8 – 12 Weeks (Full-time)",
      institution: "Institution: Kabarak University",
      contactCta: "Contact Me About Attachment",
      updateDetailsBtn: "Update Attachment Details",
      recordTitle: "Industrial Attachment Record & Placement Profile",
      recordSubtitle: "Structure reserved for recording formal industrial attachment placement credentials.",
      statusComingSoon: "Attachment Opportunity — Coming Soon",
      statusActive: "Placement Active",
      fields: {
        organization: "Organization",
        department: "Department",
        period: "Attachment Period",
        supervisor: "Supervisor",
        responsibilities: "Responsibilities",
        skillsAcquired: "Skills Acquired",
        projectsCompleted: "Projects Completed"
      },
      targetRolesTitle: "Target Attachment Roles",
      targetRoles: [
        "Information Technology / ICT Support",
        "Database Administration & Data Management",
        "Business Systems & ERP Operations",
        "Network Infrastructure & Helpdesk",
        "Digital Business Operations & Administration"
      ],
      whyRecruitTitle: "Why recruit a Kabarak DBIT attache?",
      whyRecruitDesc: "Students combine rigorous understanding of business operations with practical IT application—capable of immediate utility in database auditing, IT helpdesk, data entry verification, and office productivity automation.",
      sendInquiryBtn: "Send Attachment Inquiry",
      editNowPrompt: "Edit Attachment Fields Now"
    },
    experience: {
      subtitle: "Applied Practical Competencies",
      title: "Academic & Project Experience",
      description: "Rigorous hands-on laboratory exercises, systems coursework, and business problem simulations undertaken during Diploma studies at Kabarak University.",
      outcomesTitle: "Key Coursework Outcomes & Deliverables:",
      transferableNote: "Directly transferable to IT helpdesk, database operations, and clerical automation",
      editPrompt: "Edit details"
    },
    certificates: {
      subtitle: "Continuous Learning",
      title: "Certificates & Professional Development",
      description: "Structured placeholders for professional certifications, vendor credentials, and technical workshops underway alongside Kabarak University DBIT coursework.",
      addBtn: "Add Certificate",
      updateBtn: "Update",
      policyTitle: "Verified Credentials Policy:",
      policyDesc: "In adherence to professional academic standards, certificates and courses are presented as placeholders until accredited verification documents are submitted."
    },
    cv: {
      subtitle: "Curriculum Vitae",
      title: "Download My CV",
      description: "Access the comprehensive Curriculum Vitae detailing academic performance in DBIT at Kabarak University, technical competencies, and preparation for industrial attachment.",
      subHeader: "Industrial Attachment Application Ready",
      previewTitle: "Serah Mukami — Professional CV",
      previewSub: "Includes full details on coursework at Kabarak University, database projects, desktop applications, networking labs, and references.",
      statusBadge: "CV Document Status: Verified Academic Profile & Interactive Printable Format",
      statusText: "Employers can preview and print directly in-browser or download the formatted text/PDF file.",
      downloadBtn: "Download CV",
      previewBtn: "Preview Full CV",
      exportPdfBtn: "Export Portfolio as PDF",
      replacePrompt: "Need to replace with your latest PDF file?",
      uploadPdfBtn: "Upload your own PDF CV"
    },
    contact: {
      subtitle: "Get In Touch",
      title: "Let's Connect",
      description: "Interested in discussing an industrial attachment opportunity for 2027, an academic project collaboration, or professional networking? Please send a message below.",
      infoTitle: "Contact Information",
      emailLabel: "Email Address",
      phoneLabel: "Telephone",
      phoneSub: "Available on resume / formal inquiry",
      locationLabel: "Location & Campus",
      locationValue: "Kabarak University, Nakuru, Kenya",
      locationSub: "Open to attachment across Kenya / Remote",
      profilesTitle: "Professional Profiles",
      responseCommitmentTitle: "Prompt Response Commitment",
      responseCommitmentDesc: "Serah routinely monitors email communications for industrial attachment notices, academic inquiries, and interview invitations.",
      formTitle: "Send a Direct Message",
      formSub: "Fill in your details and Serah will get back to you promptly.",
      nameLabel: "Your Full Name *",
      namePlaceholder: "e.g. John Doe / HR Manager",
      emailInputLabel: "Your Email Address *",
      emailPlaceholder: "e.g. manager@organization.co.ke",
      subjectLabel: "Subject / Purpose *",
      subjectPlaceholder: "e.g. Industrial Attachment 2027 / ICT Opportunity",
      messageLabel: "Message *",
      messagePlaceholder: "Please outline the organization, opportunity details, or questions...",
      sendBtn: "Send Message",
      sendingBtn: "Sending...",
      directEmailClient: "Or launch your default email client",
      successTitle: "Thank You, Message Sent!",
      successDesc: "Your inquiry has been received. Serah Mukami will review your message and reply via email promptly.",
      openEmailApp: "Open in Email App",
      sendAnother: "Send Another Message"
    },
    footer: {
      rights: "© 2026 Serah Mukami. All rights reserved.",
      studentTitle: "Business Information Technology Student | Kabarak University",
      verifiedBadge: "Verified Academic Portfolio · Kabarak University DBIT",
      backToTop: "Back to Top"
    },
    qr: {
      navButton: "QR Code",
      heroButton: "Share Profile (QR)",
      cvButton: "Networking QR Code",
      footerButton: "Recruiter QR Code",
      modalTitle: "Digital Portfolio QR Code",
      modalSubtitle: "Instant mobile access for recruiters, hiring managers, and networking events.",
      scanInstructions: "Point any smartphone camera at this QR code to instantly open Serah Mukami's digital portfolio.",
      tabQr: "Direct QR Code",
      tabBadge: "Recruiter Networking Badge",
      destinationLabel: "Target Section to Open:",
      destinations: {
        home: "Main Portfolio (Home)",
        attachment: "2027 Attachment Readiness",
        projects: "Practical & Academic Projects",
        skills: "Technical Skills & Competencies",
        cv: "Curriculum Vitae (CV)",
        contact: "Direct Contact Details",
      },
      customUrlToggle: "Use Custom URL / Link",
      customUrlPlaceholder: "https://your-custom-link.com",
      colorThemeLabel: "QR Style:",
      colors: {
        navyGold: "Navy & Gold",
        highContrast: "High Contrast (B&W)",
        kabarakBlue: "Kabarak Blue",
      },
      downloadQr: "Download PNG",
      copyLink: "Copy Link",
      copied: "Copied!",
      shareLink: "Share",
      openLink: "Open Link",
      printBadge: "Print Recruiter Card",
      badgeTitle: "SERAH MUKAMI",
      badgeSubtitle: "Diploma in Business Information Technology · Kabarak University",
      badgeScanHint: "Scan with your phone to view live projects, CV, and verified academic credentials.",
      badgeFooter: "Available for 2027 Industrial Attachment Placements across Kenya",
      recruiterTip: "Tip for networking events: Save this QR code to your phone gallery or lockscreen for instant offline sharing with recruiters.",
    },
    search: {
      placeholder: "Search projects & skills... (Press '/' to focus)",
      mobilePlaceholder: "Search skills & projects...",
      quickFilterLabel: "Filter by keyword:",
      popularTags: ["Excel", "SQL", "VB.NET", "Database", "Networking", "Systems Analysis", "Access", "Data"],
      filterBadge: "Filtered by keyword",
      skillsMatches: "matching skills",
      projectsMatches: "matching projects",
      noResultsTitle: "No matching items found",
      noResultsSkills: "No skills match your keyword. Try 'Excel', 'SQL', 'VB.NET', or 'Database'.",
      noResultsProjects: "No projects match your keyword. Try 'Database', 'Access', 'VB.NET', or 'BizInfo'.",
      clearFilter: "Clear Search",
      jumpToProjects: "Jump to Projects",
      jumpToSkills: "Jump to Skills",
      resultsSummary: "matches found across portfolio",
      pressSlashHint: "Press / to search",
    }
  },
  sw: {
    nav: {
      home: "Nyumbani",
      about: "Kuhusu Mimi",
      skills: "Ujuzi",
      projects: "Miradi",
      education: "Elimu",
      attachment: "Mafunzo ya Nyanjani",
      experience: "Uzoefu",
      certificates: "Vyeti",
      cv: "Wasifu (CV)",
      contact: "Wasiliana",
      attachmentAction: "Nyanjani '27",
      languageLabel: "Lugha",
    },
    hero: {
      greeting: "Habari, naitwa Serah Mukami",
      role: "Mwanafunzi wa Teknolojia ya Habari za Biashara & Mtaalamu Mtarajiwa wa TEHAMA",
      intro: "Mimi ni mwanafunzi wa Stashahada ya Teknolojia ya Habari za Biashara (DBIT) katika Chuo Kikuu cha Kabarak mwenye shauku ya teknolojia, mifumo ya taarifa za biashara, data, na suluhu za kidijitali za vitendo. Ninafurahia kutumia teknolojia kutatua changamoto halisi za biashara na kuunda mifumo yenye tija ya kidijitali.",
      badge: "Niko Wazi kwa Nafasi za Mafunzo ya Nyanjani (Attachment) — 2027",
      viewProjects: "Tazama Miradi Yangu",
      downloadCv: "Pakua Wasifu (CV)",
      institutionLabel: "Chuo Kikuu",
      programLabel: "Mpango wa Masomo",
      statusLabel: "Hali ya Masomo",
      statusValue: "Muhula wa Mwisho — 2026",
      readinessNote: "Nimejiandaa kwa Nafasi za Mafunzo ya Nyanjani ya 2027 na Mafunzo ya TEHAMA",
      replacePhoto: "Badilisha Picha",
      uploadPhotoPrompt: "Bofya kupakia picha yako",
      readyFor2027: "Tayari kwa 2027",
    },
    about: {
      subtitle: "Wasifu wa Kitaalamu",
      title: "Kuhusu Mimi",
      p1: "Kwa sasa ninasomea Stashahada ya Teknolojia ya Habari za Biashara (DBIT) katika Chuo Kikuu cha Kabarak. Masomo yangu yamenipa uelewa mpana wa biashara na teknolojia ya habari, ikiniwezesha kuelewa jinsi teknolojia inavyosaidia mashirika, kuboresha utendaji kazi, kusimamia taarifa, na kutatua changamoto za kibiashara.",
      p2: "Ninavutiwa hasa na teknolojia ya biashara, hifadhidata (databases), uchambuzi wa data, programu za mifumo ya kompyuta, mitandao ya kompyuta, na suluhu bunifu za kidijitali.",
      p3: "Ninatazamia kwa hamu kupata uzoefu wa vitendo viwandani kupitia mafunzo ya nyanjani (industrial attachment) na kuendeleza ujuzi wangu wa kiufundi na kitaalamu.",
      focusTitle: "Nyanja Kuu za Uzingatiaji",
      focusAreas: [
        {
          title: "Teknolojia ya Biashara",
          description: "Kuelewa jinsi zana za kisasa za kidijitali, mifumo ya ERP, na mifumo ya habari inavyowezesha mashirika kurahisisha shughuli za kila siku."
        },
        {
          title: "Hifadhidata & SQL",
          description: "Kusanifu miundo ya hifadhidata, kudhibiti usafi wa data (normalization), na kuandika hoja za SQL kwa ajili ya ripoti za usimamizi."
        },
        {
          title: "Uchambuzi wa Data",
          description: "Kutathmini takwimu za kiasi na vipimo vya biashara ili kubaini mwelekeo wa utendaji na kusaidia maamuzi ya uongozi."
        },
        {
          title: "Mitandao & Miundombinu ya TEHAMA",
          description: "Kufahamu usanidi wa kimsingi wa mitandao ya LAN, itifaki za mawasiliano, utatuzi wa vifaa, na usaidizi wa kompyuta ofisini."
        }
      ],
      institutionCardTitle: "Taasisi ya Elimu",
      schoolLabel: "Shule ya Sayansi, Uhandisi na Teknolojia / Idara ya Masomo ya TEHAMA ya Biashara",
      statsTitle: "Hali ya Masomo na Mafunzo ya Nyanjani",
      stats: [
        { label: "Stashahada", value: "DBIT" },
        { label: "Taasisi", value: "Chuo Kikuu cha Kabarak" },
        { label: "Nyanja", value: "Teknolojia ya Habari za Biashara" },
        { label: "Kiambatisho", value: "Kutafuta Nafasi ya 2027" }
      ],
      verificationNote: "Nyaraka rasmi za uthibitisho wa mwanafunzi na barua za utambulisho hutolewa na Chuo Kikuu cha Kabarak unapoomba nafasi ya mafunzo.",
      campusPhotoTitle: "Mazingira ya Kielimu",
      campusPhotoDesc: "Kuunganisha Mikakati ya Biashara na Suluhu za TEHAMA"
    },
    skills: {
      subtitle: "Uwezo wa Kiufundi",
      title: "Ujuzi wa Kiteknolojia",
      description: "Uwezo wa kiufundi uliopatikana kupitia mafunzo ya vitendo maabarani, kazi za kozi, na kujisomea binafsi katika Teknolojia ya Habari za Biashara katika Chuo Kikuu cha Kabarak.",
      allTab: "Zote",
      skillUnitSingular: "nyanja ya ujuzi",
      skillUnitPlural: "nyanja za ujuzi",
      applicationPrefix: "Matumizi",
      rigorTitle: "Msingi Thabiti wa TEHAMA ya Biashara",
      rigorDesc: "Masomo ya Serah yanazingatia jinsi hifadhidata, mitandao, na mifumo ya programu inavyotumika moja kwa moja kuinua ufanisi wa kibiashara.",
      rigorCta: "Tathmini Utayari wa Nyanjani",
      categories: [
        {
          category: "Biashara & Uzalishaji",
          description: "Programu za ofisi na zana za uzalishaji kwa ajili ya ripoti za kibiashara na shughuli za kiutawala.",
          skills: [
            {
              name: "Microsoft Word",
              description: "Uandaaji wa nyaraka rasmi za kibiashara, ripoti za kitaalamu, na mawasiliano ya ofisi.",
              level: "Umahiri wa Juu",
              useCase: "Ripoti za biashara & nyaraka rasmi"
            },
            {
              name: "Microsoft Excel",
              description: "Majedwali ya data, miundo ya hisabati, fomula, hesabu za fedha, na vielelezo vya chati.",
              level: "Umahiri wa Juu",
              useCase: "Majedwali ya kifedha & takwimu"
            },
            {
              name: "Microsoft PowerPoint",
              description: "Mawasilisho ya kitaalamu, michoro ya kiufundi, na slaidi za kuelezea miradi.",
              level: "Umahiri wa Juu",
              useCase: "Mawasilisho ya kibiashara & kielimu"
            },
            {
              name: "Microsoft Access",
              description: "Muundo wa hifadhidata ya mahusiano, fomu za kuingiza data, hoja za maswali, na ripoti za kiotomatiki.",
              level: "Wastani wa Juu",
              useCase: "Usimamizi wa data za biashara ndogo na za kati"
            },
            {
              name: "Matumizi ya Kompyuta",
              description: "Usimamizi wa mifumo ya uendeshaji, faili, misingi ya vifaa vya kompyuta, na zana za kidijitali.",
              level: "Umahiri wa Juu",
              useCase: "Shughuli za jumla za TEHAMA & ofisi"
            }
          ]
        },
        {
          category: "Utengenezaji Programu",
          description: "Mantiki ya uhandisi wa programu, uundaji wa programu za kompyuta ya mezani, na michakato ya kiprogramu.",
          skills: [
            {
              name: "VB.NET",
              description: "Upangaji programu unaoongozwa na matukio, muundo wa fomu za GUI, maunganisho ya hifadhidata, na mantiki ya biashara.",
              level: "Msingi wa Kozi",
              useCase: "Mifumo ya programu za kompyuta ya mezani"
            },
            {
              name: "Programu za Kompyuta ya Mezani",
              description: "Muundo wa vipengele vya kiolesura, uthibitishaji wa data, na uhifadhi wa kumbukumbu.",
              level: "Msingi wa Kozi",
              useCase: "Programu za kiofisi & usimamizi wa kumbukumbu"
            },
            {
              name: "Misingi ya Lugha ya C",
              description: "Mantiki ya kiprogramu, udhibiti wa mtiririko, miundo ya data, kumbukumbu ya pointer, na misingi ya algoriti.",
              level: "Msingi Thabiti",
              useCase: "Kufikiri kimantiki & mifumo ya msingi ya kompyuta"
            },
            {
              name: "Misingi ya Uundaji Tovuti",
              description: "Lugha ya HTML5, mitindo ya CSS, muundo unaojirekebisha kwenye simu, na mwingiliano wa watumiaji.",
              level: "Msingi Thabiti",
              useCase: "Tovuti za taarifa & miundo ya kiolesura"
            }
          ]
        },
        {
          category: "Hifadhidata",
          description: "Uundaji wa miundo ya data, urekebishaji wa meza (normalization), uchakataji wa maswali, na usalama wa data.",
          skills: [
            {
              name: "SQL",
              description: "Lugha ya Maswali Yaliyopangwa: Hoja za SELECT, JOIN, ujumuishaji wa data, na sheria za meza.",
              level: "Wastani wa Juu",
              useCase: "Uchimbaji wa data & maswali ya hifadhidata"
            },
            {
              name: "Usimamizi wa Hifadhidata",
              description: "Michoro ya ER, urekebishaji wa 1NF-3NF, uadilifu wa data, na faharisi za funguo kuu na za kigeni.",
              level: "Msingi wa Kozi",
              useCase: "Muundo wa taarifa za shirika"
            },
            {
              name: "Microsoft Access",
              description: "Muundo wa meza, mahusiano ya meza mbalimbali, maswali, fomu, na ripoti za biashara.",
              level: "Wastani wa Juu",
              useCase: "Ubunifu wa haraka wa hifadhidata na ripoti"
            }
          ]
        },
        {
          category: "Mitandao ya Kompyuta",
          description: "Miundo ya mawasiliano ya kompyuta, miundombinu ya mtandao wa ndani (LAN), na itifaki.",
          skills: [
            {
              name: "Misingi ya Mitandao",
              description: "Mfumo wa tabaka 7 wa OSI, TCP/IP, anuani za IPv4, kugawa mitandao (subnetting), topolojia za LAN, na nyaya za mtandao.",
              level: "Msingi wa Kozi",
              useCase: "Ufungaji wa LAN ofisini, muunganisho & msaada wa TEHAMA"
            }
          ]
        },
        {
          category: "Data & Uchambuzi",
          description: "Mbinu za takwimu, tathmini ya vipimo vya biashara, na kusaidia maamuzi ya usimamizi.",
          skills: [
            {
              name: "Uchambuzi wa Data",
              description: "Takwimu za maelezo, usafishaji wa data, kubaini mielekeo, majedwali ya pivot, na uundaji wa chati.",
              level: "Wastani wa Juu",
              useCase: "Tathmini ya utendaji wa kibiashara & vipimo"
            },
            {
              name: "Mifumo ya Taarifa za Biashara",
              description: "Dhana za Mifumo ya ERP, Mifumo ya Taarifa za Usimamizi (MIS), Mifumo ya Kusaidia Maamuzi (DSS).",
              level: "Msingi wa Kozi",
              useCase: "Kuunganisha mikakati ya TEHAMA na malengo ya shirika"
            }
          ]
        }
      ]
    },
    projects: {
      subtitle: "Kazi na Miradi Yangu",
      title: "Miradi & Suluhu Zilizotumika",
      description: "Mifumo ya vitendo inayojumuisha misingi ya Teknolojia ya Habari za Biashara, mifumo ya hifadhidata, na programu zilizoundwa kutatua mahitaji halisi ya kibiashara.",
      addProjectBtn: "Ongeza Mradi Mpya",
      featuredBadge: "Mradi Maalum",
      featuredSub: "Mfumo wa Biashara na Teknolojia",
      featuredIntegrationTitle: "Muungano wa Biashara + Teknolojia:",
      featuredIntegrationDesc: "Bizinfo Corner inachanganya dhana za Teknolojia ya Habari za Biashara na ubunifu wa kidijitali ili kubadilisha takwimu ngumu kuwa maamuzi rahisi ya kiutendaji.",
      viewDetails: "Tazama Maelezo ya Mradi",
      liveDemo: "Onyesho la Moja kwa Moja",
      githubRepo: "Hifadhi ya GitHub",
      platformConcept: "Wazo la Kiolesura cha Mfumo",
      academicSectionTitle: "Miradi ya Masomo na Mifumo ya Kikozi",
      kabarakPortfolioTag: "Kazi za DBIT Chuo Kikuu cha Kabarak",
      viewAcademicDetails: "Tazama Maelezo ya Kitaaluma",
      statusFeatured: "Maalum",
      statusAcademic: "Mradi wa Masomo",
      statusComingSoon: "Inakuja Hivi Karibuni",
    },
    education: {
      subtitle: "Historia ya Kielimu",
      title: "Mfuatano wa Masomo",
      description: "Sifa rasmi za kitaaluma zinazounganisha misingi ya usimamizi wa biashara na mifumo ya kiteknolojia ya kompyuta.",
      higherEduBadge: "Sifa ya Elimu ya Juu",
      program: "Stashahada ya Teknolojia ya Habari za Biashara (DBIT)",
      institution: "Chuo Kikuu cha Kabarak",
      location: "Nakuru, Kenya",
      status: "Muhula wa Mwisho — 2026",
      period: "2024 – 2026",
      desc: "Mpango unaojumuisha usimamizi wa biashara na miundombinu ya kisasa ya TEHAMA. Hukuza ujuzi katika mifumo ya shirika, utengenezaji wa programu, usimamizi wa data, na uchambuzi wa kibiashara.",
      areasTitle: "Masomo Muhimu Yaliyosomwa",
      rigorNote: "Nyaraka za matokeo ya masomo na barua za utambulisho hutolewa rasmi unapoomba mafunzo ya nyanjani.",
      gradesPrivacyNote: "Alama hazijaorodheshwa kwa faragha ya kitaaluma",
      secondaryTitle: "Msingi wa Shule ya Upili",
      secondaryPlaceholderTag: "Sehemu Inayoweza Kuhaririwa",
      secondaryQualification: "Cheti cha Elimu ya Sekondari Kenya (KCSE)",
      secondaryDefaultName: "Shule ya Upili (Kenya)",
      secondaryPeriod: "Kabla ya Chuo",
      secondaryDesc: "Nilikamilisha masomo ya sekondari nchini Kenya, nikipata msingi thabiti katika hisabati, sayansi, lugha, na masomo ya kijamii yanayosaidia masomo ya TEHAMA ya Biashara.",
      secondaryNote: "Humwandaa mwanafunzi kwa ajili ya kufikiri kimantiki na kihesabu katika masomo ya TEHAMA",
      secondaryPersonalizePrompt: "Bofya kubinafsisha jina la shule yako"
    },
    attachment: {
      subtitle: "Uhusiano wa Kiviwanda",
      title: "Mafunzo ya Nyanjani (Industrial Attachment)",
      badge: "Kutafuta Nafasi ya Mafunzo ya Nyanjani — 2027",
      bannerTitle: "Kutafuta Nafasi ya Mafunzo ya Nyanjani — 2027",
      quote: "Ninatafuta fursa ya kupata uzoefu wa vitendo viwandani ambapo ninaweza kutumia maarifa niliyopata kupitia Stashahada yangu ya Teknolojia ya Habari za Biashara huku nikijifunza kutoka kwa wataalamu wenye uzoefu.",
      availability: "Inapatikana kuanzia: Kipindi cha Nyanjani cha 2027",
      duration: "Muda: Wiki 8 – 12 (Muda Kamili)",
      institution: "Chuo: Chuo Kikuu cha Kabarak",
      contactCta: "Wasiliana Nami Kuhusu Kiambatisho",
      updateDetailsBtn: "Sasisha Taarifa za Nyanjani",
      recordTitle: "Kumbukumbu ya Mafunzo ya Nyanjani na Wasifu wa Nafasi",
      recordSubtitle: "Muundo uliotengwa kurekodi nafasi rasmi ya mafunzo ya nyanjani pindi itakapothibitishwa.",
      statusComingSoon: "Nafasi ya Nyanjani — Inakuja Hivi Karibuni",
      statusActive: "Nafasi Imethibitishwa",
      fields: {
        organization: "Shirika / Kampuni",
        department: "Idara",
        period: "Muda wa Nyanjani",
        supervisor: "Msimamizi",
        responsibilities: "Majukumu",
        skillsAcquired: "Ujuzi Uliopatikana",
        projectsCompleted: "Miradi Iliyokamilika"
      },
      targetRolesTitle: "Idara Zinazolengwa kwa Nyanjani",
      targetRoles: [
        "Teknolojia ya Habari / Usaidizi wa TEHAMA",
        "Usimamizi wa Hifadhidata & Data",
        "Mifumo ya Biashara & Shughuli za ERP",
        "Miundombinu ya Mitandao & Dawati la Usaidizi",
        "Shughuli za Kidijitali za Biashara & Utawala"
      ],
      whyRecruitTitle: "Kwa nini umchukue mwanafunzi wa DBIT kutoka Kabarak?",
      whyRecruitDesc: "Wanafunzi wana uelewa thabiti wa shughuli za biashara pamoja na matumizi halisi ya TEHAMA—wenye uwezo wa kusaidia mara moja katika ukaguzi wa hifadhidata, msaada wa kompyuta, uhakiki wa data, na uboreshaji wa shughuli za ofisi.",
      sendInquiryBtn: "Tuma Ombi la Nafasi ya Nyanjani",
      editNowPrompt: "Hariri Sehemu za Nyanjani Sasa"
    },
    experience: {
      subtitle: "Uwezo wa Vitendo Uliotumika",
      title: "Uzoefu wa Kitaaluma & Miradi",
      description: "Mazoezi ya vitendo maabarani, kazi za mifumo ya kozi, na masimulizi ya changamoto za kibiashara zilizofanywa wakati wa masomo ya Stashahada katika Chuo Kikuu cha Kabarak.",
      outcomesTitle: "Matokeo Muhimu ya Masomo na Kazi Zilizowasilishwa:",
      transferableNote: "Ujuzi unaotumika moja kwa moja kwenye dawati la TEHAMA, hifadhidata, na shughuli za ofisi",
      editPrompt: "Hariri maelezo"
    },
    certificates: {
      subtitle: "Kujifunza Endelevu",
      title: "Vyeti & Maendeleo ya Kitaalamu",
      description: "Nafasi maalum za vyeti vya kitaalamu, mafunzo ya watoa huduma wa teknolojia, na warsha zinazoendelea sambamba na masomo ya DBIT Chuo Kikuu cha Kabarak.",
      addBtn: "Ongeza Cheti",
      updateBtn: "Sasisha",
      policyTitle: "Sera ya Uthibitishaji wa Vyeti:",
      policyDesc: "Kulingana na viwango vya kitaalamu vya kitaaluma, vyeti na kozi huonyeshwa kama nafasi maalum hadi nyaraka rasmi za uthibitisho zitakapowasilishwa."
    },
    cv: {
      subtitle: "Wasifu Binafsi",
      title: "Pakua Wasifu Wangu (CV)",
      description: "Pata wasifu kamili unaoelezea mafanikio ya masomo ya DBIT katika Chuo Kikuu cha Kabarak, uwezo wa kiufundi, na utayari wa mafunzo ya nyanjani.",
      subHeader: "Tayari kwa Maombi ya Mafunzo ya Nyanjani",
      previewTitle: "Serah Mukami — Wasifu wa Kitaalamu",
      previewSub: "Inajumuisha maelezo kamili ya masomo Chuo Kikuu cha Kabarak, miradi ya hifadhidata, programu za kompyuta, maabara ya mitandao, na wadhamini.",
      statusBadge: "Hali ya Wasifu: Wasifu Uliothibitishwa wa Kitaaluma & Muundo wa Kuchapisha Moja kwa Moja",
      statusText: "Waajiri wanaweza kukagua na kuchapisha moja kwa moja kwenye kivinjari au kupakua nakala.",
      downloadBtn: "Pakua CV",
      previewBtn: "Kagua CV Yote",
      exportPdfBtn: "Chapisha Wasifu kama PDF",
      replacePrompt: "Unahitaji kubadilisha na faili yako mpya ya PDF?",
      uploadPdfBtn: "Pakia faili yako ya PDF ya CV"
    },
    contact: {
      subtitle: "Wasiliana Nami",
      title: "Tuwasiliane",
      description: "Je, unavutiwa kujadili nafasi ya mafunzo ya nyanjani kwa mwaka 2027, ushirikiano wa miradi ya masomo, au mtandao wa kitaalamu? Tafadhali tuma ujumbe hapa chini.",
      infoTitle: "Taarifa za Mawasiliano",
      emailLabel: "Barua Pepe",
      phoneLabel: "Nambari ya Simu",
      phoneSub: "Inapatikana kwenye wasifu / maombi rasmi",
      locationLabel: "Mahali & Chuo Kikuu",
      locationValue: "Chuo Kikuu cha Kabarak, Nakuru, Kenya",
      locationSub: "Niko tayari kwa nafasi kote Kenya au kwa njia ya Mtandao",
      profilesTitle: "Wasifu wa Mitandao ya Kitaalamu",
      responseCommitmentTitle: "Ahadi ya Majibu ya Haraka",
      responseCommitmentDesc: "Serah hufuatilia barua pepe mara kwa mara kwa ajili ya taarifa za mafunzo ya nyanjani, maswali ya masomo, na mialiko ya mahojiano.",
      formTitle: "Tuma Ujumbe wa Moja kwa Moja",
      formSub: "Jaza taarifa zako na Serah atawasiliana nawe bila kuchelewa.",
      nameLabel: "Jina Lako Kamili *",
      namePlaceholder: "k.m. John Doe / Meneja wa Rasilimali Watu",
      emailInputLabel: "Barua Pepe Yako *",
      emailPlaceholder: "k.m. meneja@shirika.co.ke",
      subjectLabel: "Mada / Kusudi *",
      subjectPlaceholder: "k.m. Mafunzo ya Nyanjani 2027 / Fursa ya TEHAMA",
      messageLabel: "Ujumbe *",
      messagePlaceholder: "Tafadhali eleza maelezo ya shirika, fursa iliyopo, au maswali yako...",
      sendBtn: "Tuma Ujumbe",
      sendingBtn: "Inatuma...",
      directEmailClient: "Au fungua programu yako ya kawaida ya barua pepe",
      successTitle: "Asante Sana, Ujumbe Umetumwa!",
      successDesc: "Ujumbe wako umepokelewa. Serah Mukami ataukagua na kujibu kupitia barua pepe haraka iwezekanavyo.",
      openEmailApp: "Fungua Kwenye Programu ya Barua Pepe",
      sendAnother: "Tuma Ujumbe Mwingine"
    },
    footer: {
      rights: "© 2026 Serah Mukami. Haki zote zimehifadhiwa.",
      studentTitle: "Mwanafunzi wa Teknolojia ya Habari za Biashara | Chuo Kikuu cha Kabarak",
      verifiedBadge: "Wasifu Uliothibitishwa wa Kitaaluma · Kabarak University DBIT",
      backToTop: "Rudi Juu"
    },
    qr: {
      navButton: "Msimbo wa QR",
      heroButton: "Shiriki Wasifu (QR)",
      cvButton: "Msimbo wa QR wa Wasifu",
      footerButton: "QR ya Waajiri",
      modalTitle: "Msimbo wa QR wa Wasifu wa Kidijitali",
      modalSubtitle: "Upatikanaji wa haraka kwa njia ya simu kwa ajili ya waajiri na matukio ya kitaalamu.",
      scanInstructions: "Elekeza kamera ya simu yoyote mahiri kwenye msimbo huu wa QR kufungua moja kwa moja wasifu wa kidijitali wa Serah Mukami.",
      tabQr: "Msimbo wa QR Moja kwa Moja",
      tabBadge: "Kadi ya Mawasiliano ya Waajiri",
      destinationLabel: "Sehemu ya Kufungua Moja kwa Moja:",
      destinations: {
        home: "Wasifu Kamili (Mwanzo)",
        attachment: "Utayari wa Mafunzo ya Nyanjani 2027",
        projects: "Miradi ya Masomo na Vitendo",
        skills: "Ujuzi na Umahiri wa Kiteknolojia",
        cv: "Wasifu wa Kazi (CV)",
        contact: "Mawasiliano ya Moja kwa Moja",
      },
      customUrlToggle: "Tumia Kiungo Maalum",
      customUrlPlaceholder: "https://kiungo-chako.com",
      colorThemeLabel: "Mtindo wa QR:",
      colors: {
        navyGold: "Buluu ya Bahari & Dhahabu",
        highContrast: "Utofauti wa Juu (Nyeusi/Nyeupe)",
        kabarakBlue: "Buluu ya Kabarak",
      },
      downloadQr: "Pakua PNG",
      copyLink: "Nakili Kiungo",
      copied: "Imenakiliwa!",
      shareLink: "Shiriki",
      openLink: "Fungua Kiungo",
      printBadge: "Chapisha Kadi ya Mwajiri",
      badgeTitle: "SERAH MUKAMI",
      badgeSubtitle: "Stashahada ya Teknolojia ya Habari za Biashara · Chuo Kikuu cha Kabarak",
      badgeScanHint: "Changanua kwa simu yako ili kuona miradi, CV, na sifa zilizothibitishwa za kitaaluma.",
      badgeFooter: "Niko tayari kwa nafasi za mafunzo ya nyanjani (attachment) mwaka 2027 kote Kenya",
      recruiterTip: "Kidokezo cha matukio ya kitaalamu: Hifadhi picha hii ya QR kwenye simu yako ili uweze kuionyesha waajiri wakati wowote.",
    },
    search: {
      placeholder: "Tafuta miradi & ujuzi... (Bonyeza '/' kulenga)",
      mobilePlaceholder: "Tafuta miradi & ujuzi...",
      quickFilterLabel: "Chuja kwa neno:",
      popularTags: ["Excel", "SQL", "VB.NET", "Database", "Networking", "Systems Analysis", "Access", "Data"],
      filterBadge: "Imechujwa kwa neno",
      skillsMatches: "ujuzi unaolingana",
      projectsMatches: "miradi inayolingana",
      noResultsTitle: "Hakuna vipengele vinavyolingana",
      noResultsSkills: "Hakuna ujuzi unaolingana na neno lako. Jaribu 'Excel', 'SQL', 'VB.NET', au 'Database'.",
      noResultsProjects: "Hakuna miradi inayolingana na neno lako. Jaribu 'Database', 'Access', 'VB.NET', au 'BizInfo'.",
      clearFilter: "Futa Utafutaji",
      jumpToProjects: "Nenda kwenye Miradi",
      jumpToSkills: "Nenda kwenye Ujuzi",
      resultsSummary: "vipengele vimepatikana kote kwenye wasifu",
      pressSlashHint: "Bonyeza / kutafuta",
    }
  }
};
