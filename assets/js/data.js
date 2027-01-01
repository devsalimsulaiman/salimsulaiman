/* ============================================================
   SALIM PORTFOLIO — CONTENT DATA
   Edit this file to update projects, teaching, research, writing,
   and photography without changing the page layouts.

   - Image paths are relative to the site root (no leading slash).
   - Project count, years of experience and teaching hours are all
     computed from this file.
   - Project categories drive the filters:
       product · platform · ai · frontend · mobile
     (any other category, e.g. "e-commerce", shows under "All").
   - Writing and photography entries marked placeholder:true are
     hidden from visitors until you replace them (or set
     showPlaceholders: true to preview the slots).
   ============================================================ */

window.PORTFOLIO_DATA = {
  developerStartYear: 2020,

  showPlaceholders: false,

  contact: {
    location: "⚲ Perak, Malaysia",
    phone: "+601172236602",
    email: "devsalimsulaiman@gmail.com",
    github: "https://github.com/devsalimsulaiman",
    instagramLiterature: "https://www.instagram.com/salimsulaiman.el/"
  },

  projects: [

    {
      title: "My Rabbits — Farm Records App",
      categories: ["mobile", "product"],
      meta: ["Android App", "AgriTech", "Offline-first", "UI/UX"],
      description: "An Android app that lets rabbit farmers keep all their farm records on their phone, with no account and no internet needed. Covers rabbits and cages, breeding and births, feeding, treatments, mortality, expenses and tasks with reminders, brought together in a farm dashboard. Records live in an on-device SQLite database, with backup and restore files and a dark mode.",
      tags: ["Ionic", "Angular", "Capacitor", "SQLite", "Android"],
      /* When the app is live on Google Play, put its address between the quotes of url:
         https://play.google.com/store/apps/details?id=com.metrolabx.myrabbits
         While url is empty, pendingLabel is shown instead of a link. */
      url: "",
      linkLabel: "Get it on Google Play",
      pendingLabel: "Google Play: to be available",
      image: "assets/img/projects/my-rabbits.webp"
    },

    {
      title: "TobsTech Software Solutions",
      categories: ["frontend", "product"],
      meta: ["Website", "Company", "Corporate", "Frontend"],
      description: "A client corporate website for an Abuja-based software company, presenting its three products (TobMediq electronic medical records, RAGA digital payments and SmartClass school management) alongside its services and the industries it serves. Features an interactive services showcase that rotates automatically and can be paused, with clear routes to product demos and the team.",
      tags: ["Corporate UI", "Multi-page", "Interactive UI"],
      url: "https://tobstechnology.com/",
      linkLabel: "View live project",
      image: "assets/img/projects/tobstech.png"
    },

    {
      title: "Fifi & Lili — Restaurant Platform",
      categories: ["frontend", "product", "platform"],
      meta: ["Restaurant", "Online Ordering", "Reservations", "UI/UX"],
      description: "A premium, responsive multi-page restaurant website featuring categorized menus, food search and filtering, grid/list views, detailed food pages, and an interactive shopping bag. Includes experiences for QR table ordering, online pickup and nationwide delivery, space reservations, birthday celebrations, wedding proposal surprises, virtual queue management, customer loyalty rewards, and secure checkout interfaces.",
      tags: [
        "Responsive UI",
        "Bootstrap",
        "JavaScript",
        "Online Ordering",
        "Reservations",
        "Customer Loyalty"
      ],
      url: "https://fifi-and-lili.netlify.app/",
      linkLabel: "View live project",
      image: "assets/img/projects/fifi-lili.webp"
    },

    {
      title: "OpenCloud Technologies",
      categories: ["frontend", "product"],
      meta: ["Website", "Company", "Corporate", "Frontend"],
      description: "A client corporate website for a Nigerian technology company delivering cloud-native infrastructure, RegTech compliance platforms, AgricTech value-chain tools and data intelligence — designed and built around their brand, content and conversion goals.",
      tags: ["Responsive", "Corporate UI", "Multi-page"],
      url: "https://opencloudtechnologiesltd.ng/",
      linkLabel: "View live project",
      image: "assets/img/projects/opencloud.webp"
    },

    {
  title: "Metro & Homes — Honest Home Goods",
  categories: ["frontend", "product", "e-commerce"],
  meta: ["Home Goods", "Furniture & Decor", "Online Shopping", "UI/UX"],
  description: "A premium, responsive multi-page e-commerce website for handmade, small-batch home goods featuring category browsing by room and ritual, product filtration across furniture, ceramics, textiles, and lighting, and a dynamic side-cart drawer mechanism. Includes comprehensive client experiences for seamless online order placement, secure payment checkouts, interactive customer review sections, promotion code application, and detailed order tracking workflows.",
  tags: [
    "Responsive UI",
    "Tailwind CSS",
    "JavaScript",
    "E-commerce",
    "Shopping Bag Flow",
    "Order Tracking"
  ],
  url: "https://metro-and-homes.netlify.app/",
  linkLabel: "View live project",
  image: "assets/img/projects/metro-homes.webp"
},

    {
      title: "KariyaPay",
      categories: ["product", "platform"],
      meta: ["FinTech", "Product"],
      description: "Secure online payments with escrow protection until delivery is confirmed. Instant Nigerian bank or wallet transfers, payment links, and payment management in one system.",
      tags: ["Payments", "Escrow", "Web App"],
      url: "https://kariyapay.com",
      linkLabel: "View live project",
      image: "assets/img/projects/kariyapay.webp"
    },
    {
      title: "School Management System",
      categories: ["product", "platform", "ai"],
      meta: ["SaaS", "Education"],
      description: "An AI-powered, role-based school operations platform covering learning, lesson plans, attendance, grading, messaging, payments, recaps and group discussions.",
      tags: ["AI", "Role-based", "SaaS"],
      url: "https://edumacro.com",
      linkLabel: "View live project",
      image: "assets/img/projects/edumacro.webp"
    },
    {
      title: "MetroLabX",
      categories: ["frontend", "product"],
      meta: ["Website", "Company", "Corporate", "Frontend"],
      description: "A fully responsive multi-page corporate site for a company spanning software development, AI integration and architecture solutions.",
      tags: ["Responsive", "Corporate UI", "Multi-page"],
      url: "https://metrolabx.com",
      linkLabel: "View live project",
      image: "assets/img/projects/metrolabx.webp"
    },
    {
      title: "Kuantarium Technologies",
      categories: ["frontend", "product"],
      meta: ["Website", "Company", "Corporate", "Frontend"],
      description: "A fully responsive multi-page corporate site for a tech company spanning software development.",
      tags: ["Responsive", "Corporate UI", "Multi-page"],
      url: "https://kuantarium.com",
      linkLabel: "View live project",
      image: "assets/img/projects/ktl.webp"
    },
    {
      title: "Visitor Management System",
      categories: ["frontend", "product"],
      meta: ["Landing page", "UX"],
      description: "A sleek landing experience presenting frictionless check-in, enhanced security, key benefits and clear demo-focused calls to action.",
      tags: ["UI/UX", "Conversion", "Responsive"],
      url: "https://visitavia.com",
      linkLabel: "View live project",
      image: "assets/img/projects/visitavia.webp"
    },
    {
      title: "Macathie — Buyers",
      categories: ["platform", "product"],
      meta: ["E-commerce", "Angular"],
      description: "A responsive Angular commerce platform with filtering, sorting, cart, wishlist, address book, order management, promotions, loyalty points, notifications and ratings.",
      tags: ["Angular", "APIs", "Commerce"],
      url: "https://macathie.com",
      linkLabel: "View live project",
      image: "assets/img/projects/macathie.webp"
    },
    {
      title: "Community-led Monitoring Platform",
      categories: ["platform", "ai"],
      meta: ["GovTech", "Data"],
      description: "A Sierra Leone government health monitoring tool with API-powered data workflows, CRUD operations and chart-based real-time visual analytics.",
      tags: ["Analytics", "API", "Dashboard"],
      url: "https://clm.mohsdwb.com",
      linkLabel: "View live project",
      image: "assets/img/projects/clm.webp"
    },
    {
      title: "Multilingual Web App",
      categories: ["frontend"],
      meta: ["Internationalization", "Angular"],
      description: "An Angular i18n single-page application supporting Arabic, French and English variants for locale-aware user experiences.",
      tags: ["i18n", "Arabic", "French"],
      url: "https://github.com/devsalimsulaiman/i18n",
      linkLabel: "View repository",
      image: "assets/img/projects/portfolio-i18n.webp"
    },
    {
      title: "Macathie — Vendors",
      categories: ["platform", "product"],
      meta: ["E-commerce", "Vendor portal"],
      description: "A custom vendor operations platform for inventory, discounts, advertising, orders and real-time dashboard analytics with backend synchronization.",
      tags: ["Inventory", "Dashboards", "API"],
      url: "https://vendor.macathie.com",
      linkLabel: "View live project",
      image: "assets/img/projects/vendors.webp"
    },
    {
      title: "Handwriting Recognition",
      categories: ["ai"],
      meta: ["Machine learning", "Computer vision"],
      description: "A Python deep-learning project using TensorFlow and the MNIST dataset to train models that recognize handwritten digits.",
      tags: ["Python", "TensorFlow", "MNIST"],
      url: "https://github.com/devsalimsulaiman/Handwritten-Digit-Recognition-with-TensorFlow",
      linkLabel: "View repository",
      image: "assets/img/projects/handwriting.webp"
    }
  ],

  coreTech: {
    "MEAN stack": ["MongoDB", "Express.js", "Angular", "Node.js"],
    "Languages": ["JavaScript", "TypeScript", "Python", "Java"],
    "Frontend": ["HTML5", "CSS3", "Angular", "Ionic", "Bootstrap", "Materialize", "i18n"],
    "Data & systems": ["MongoDB", "MySQL", "TensorFlow", "DBMS", "Data Structures", "Algorithms", "OOP", "Operating Systems"],
    "Craft & tooling": ["Git", "REST APIs", "UI/UX", "SEO", "Huawei Datacom", "CorelDRAW", "Hardware troubleshooting"]
  },

  academic: {
    get teachingHours() {
      return this.courses.reduce((sum, course) => sum + (course.hours || 0), 0);
    },
    teachingNote: "Spanned across multi courses and different undergraduate classes",
    courses: [
      {
        code: "TFB3113",
        title: "Data Mining",
        semester: "May / 2026",
        hours: 60,
        summary: "Lab demonstration for 3rd year undergraduate students. This course covers the fundamental principles of data mining and data warehousing. It provides an algorithmic and application-driven perspective on extracting meaningful patterns from large data structures.",
        placeholder: true
      },
      {
        code: "TEB3233 ",
        title: "Computer Ethics and Cyber Law",
        semester: "May / 2026",
        hours: 33,
        summary: "Tutorial Classes for 3rd year undergraduate students. This course examines the ethical issues surrounding computer usage and maps out the direct connection between ethics and modern technology.  It reviews definitions of computer ethics, professional responsibilities, and the basic principles of Malaysian law regarding cyber issues. Core topics include computer security, privacy, global information ethics, and intellectual property.",
        placeholder: true
      },
      {
        code: "TFB1023",
        title: "Database Management System",
        semester: "September / 2026",
        hours: 93,
        summary: "Lab demonstration for 1st year undergraduate students. Part of the Computing Core Discipline, this course covers the structural creation, standard manipulation, and storage architectures of corporate datasets. It introduces students to entity-relationship modeling, database lifecycle design, relational query constraints, and Structured Query Language (SQL) execution. It provides the data storage foundation required before students advance into higher-tier analytics tracks.",
        placeholder: true
      }
    ],
    research: {
      degree: "MSc in Computer Science by Research",
      university: "Universiti Teknologi PETRONAS (UTP), Malaysia",
      focus: "Resource-aware artificial intelligence for clinically meaningful and operationally feasible decision support, connecting computer science with clinical computing through explainable knowledge representation, hospital resource awareness and sepsis-focused reasoning.",
      topic: "Resource-aware explainable knowledge-graph methods for operationally feasible sepsis decision support, with emphasis on linking patient/clinical knowledge to changing operational resources and clinician-supervised decision pathways.",
      outputs: [
        {
          type: "Systematic review manuscript",
          title: "Resource-Aware Explainable Knowledge Graph Framework for Sepsis Decision Support — A Systematic Review"
        },
        {
          type: "Framework manuscript",
          title: "Towards Resource-Aware Sepsis Decision Support: A Proposed Dual-Layer Knowledge Graph Framework"
        },
        {
          type: "Research manuscript / work in progress",
          title: "RG-CDSS: A Resource-Gated, Inventory-Aware Clinical Decision Support Framework for Safe Drug Substitution in Hospital Settings"
        }
      ]
    }
  },

  writing: [
    { title: "Poem 01", kind: "Poetry", excerpt: "Add a short excerpt from your poem here in assets/js/data.js.", placeholder: true },
    { title: "Poem 02", kind: "Poetry", excerpt: "A compact writing card ready for your title, line or short literary note.", placeholder: true },
    { title: "Poem 03", kind: "Poetry", excerpt: "Keep excerpts brief here and direct readers to Instagram for the complete archive.", placeholder: true },
    { title: "Poem 04", kind: "Poetry", excerpt: "This entry is intentionally easy to replace without touching the page markup.", placeholder: true },
    { title: "Poem 05", kind: "Poetry", excerpt: "Use this space for one or two memorable lines from the piece.", placeholder: true },
    { title: "Poem 06", kind: "Poetry", excerpt: "Selected writing can be reordered directly in the data array.", placeholder: true },
    { title: "Poem 07", kind: "Poetry", excerpt: "A seventh slot is included as requested; add or remove entries freely.", placeholder: true }
  ],

  /* Photography: 7 portrait frames. Swap src/alt/title/caption for each real photo.
     Use portrait images (4:5 works best). alt describes what's in the frame for screen readers;
     caption is the short description shown under the image (on hover on desktop). */
  photography: [
    {
      src: "assets/img/photos/placeholder-portrait.webp",
      alt: "Placeholder still: a man in a dark suit and tie, lit in warm amber light, mid-conversation. Subtitle reads: That before you were domesticated, you were like fire.",
      title: "Frame 01",
      caption: "“That before you were domesticated, you were like fire.” Placeholder frame; the real photograph lands here soon."
    },
    {
      src: "assets/img/photos/placeholder-portrait.webp",
      alt: "Placeholder still: a man in a dark suit and tie, lit in warm amber light, mid-conversation. Subtitle reads: That before you were domesticated, you were like fire.",
      title: "Frame 02",
      caption: "“That before you were domesticated, you were like fire.” Placeholder frame; the real photograph lands here soon."
    },
    {
      src: "assets/img/photos/placeholder-portrait.webp",
      alt: "Placeholder still: a man in a dark suit and tie, lit in warm amber light, mid-conversation. Subtitle reads: That before you were domesticated, you were like fire.",
      title: "Frame 03",
      caption: "“That before you were domesticated, you were like fire.” Placeholder frame; the real photograph lands here soon."
    },
    {
      src: "assets/img/photos/placeholder-portrait.webp",
      alt: "Placeholder still: a man in a dark suit and tie, lit in warm amber light, mid-conversation. Subtitle reads: That before you were domesticated, you were like fire.",
      title: "Frame 04",
      caption: "“That before you were domesticated, you were like fire.” Placeholder frame; the real photograph lands here soon."
    },
    {
      src: "assets/img/photos/placeholder-portrait.webp",
      alt: "Placeholder still: a man in a dark suit and tie, lit in warm amber light, mid-conversation. Subtitle reads: That before you were domesticated, you were like fire.",
      title: "Frame 05",
      caption: "“That before you were domesticated, you were like fire.” Placeholder frame; the real photograph lands here soon."
    },
    {
      src: "assets/img/photos/placeholder-portrait.webp",
      alt: "Placeholder still: a man in a dark suit and tie, lit in warm amber light, mid-conversation. Subtitle reads: That before you were domesticated, you were like fire.",
      title: "Frame 06",
      caption: "“That before you were domesticated, you were like fire.” Placeholder frame; the real photograph lands here soon."
    },
    {
      src: "assets/img/photos/placeholder-portrait.webp",
      alt: "Placeholder still: a man in a dark suit and tie, lit in warm amber light, mid-conversation. Subtitle reads: That before you were domesticated, you were like fire.",
      title: "Frame 07",
      caption: "“That before you were domesticated, you were like fire.” Placeholder frame; the real photograph lands here soon."
    }
  ],

  /* "Latest on Instagram": the 4 posts shown on /free-time. They open in the viewer.
     The "Visit @salimsulaiman.el" button always links to the full profile.
     Optional: set useLiveFeed: true once the Netlify function is set up (see README)
     to replace these with your newest posts automatically. */
  instagram: {
    profile: "https://www.instagram.com/salimsulaiman.el/",
    useLiveFeed: false,
    posts: [
      {
        src: "assets/img/instagram/post-01.webp",
        title: "Deep Down In My Heart",
        caption: "Poem",
        alt: "Poem, Deep Down In My Heart: Deep down in my heart, I wish for everyone’s eternal peace. Irrespective of their race and bloodline, irrespective of their faith, irrespective of how they lived, irrespective of anything. Deep down I wish for every heart that is capable of feeling pain to remain painless for all eternity. If I am offered the chance to take all the pains for eternity, I will take them all just so that everyone will be free of them. This is the level to which I have quietly loved, and this is the level to which I will keep loving. Salim Sulaiman el."
      },
      {
        src: "assets/img/instagram/post-02.webp",
        title: "Metal mentality",
        caption: "Note",
        alt: "Note: There are men that learned some things early in life simply because they grew up with a father. While there are men that learned some things early in life simply because they grew up without a father, yes. The point is, pressure makes diamonds. The pressures of life hit us at different points, and when they hit, sometimes, the only way to keep yourself going is to see yourself as a diamond in progress. Never allow life to cripple you mentally. Come what may, you must keep up with the metal mentality. Salimsulaiman.el"
      },
      {
        src: "assets/img/instagram/post-03.webp",
        title: "Same Hunger",
        caption: "Poem",
        alt: "Poem, Same Hunger: She would decline when I tell her to put her hands in fire. Then she would put her hands in the fire after seeing my anger at her declination. Of this I am sure, she wants me above her own instinctual desire for self-preservation, yes. Burn me to ashes for your light. This is a simple definition for her hunger. I could only feign anger towards her, and with equal freedom from the instinctual desire for self-preservation, I, too, carry same hunger towards her. Salim Sulaiman el."
      },
      {
        src: "assets/img/instagram/post-04.webp",
        title: "Love and courage",
        caption: "Note",
        alt: "Note: The most important thing is that we are moving through life with love. And another important thing is that we are moving through life with courage. Salim Sulaiman el."
      }
    ]
  }
};
