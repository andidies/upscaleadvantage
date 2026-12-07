import type { Dictionary } from "./types";

/**
 * English site copy. Edit text here; layout lives in src/components.
 * Keep claims, offer names and founder roles in sync with fr.ts.
 */
const en: Dictionary = {
  localeName: "English",
  switchToLabel: "English version of this page",
  switchToShort: "EN",
  meta: {
    home: {
      title: "Upscale Advantage | U.S. Market Entry for B2B Companies",
      description:
        "Upscale Advantage helps established B2B companies bring a proven product or service to the United States and build their first U.S. sales pipeline. In English or French.",
    },
    services: {
      title: "Services | U.S. Market Entry and Sales Leadership",
      description:
        "U.S. Market Entry Assessment, 90-Day U.S. Launch, Fractional CRO and Managed Sales Operations for established B2B companies entering the United States.",
    },
    launch: {
      title: "90-Day U.S. Launch | Upscale Advantage",
      description:
        "Prepare your offer, get in front of U.S. buyers and advance qualified opportunities in three phases over 90 days, with a team that leads the work.",
    },
    about: {
      title: "About Stephan Morin and Kim Grégoire | Upscale Advantage",
      description:
        "Meet Stephan Morin and Kim Grégoire, the founders who work directly with your team on your U.S. expansion, from market decisions to follow-up.",
    },
    contact: {
      title: "Contact | Book a U.S. Expansion Call",
      description:
        "Tell us what you sell, where it works today and what you want to achieve in the United States. Calls available in English and French.",
    },
    privacy: {
      title: "Privacy | Upscale Advantage",
      description: "Privacy information for the Upscale Advantage website.",
    },
  },
  common: {
    brand: "Upscale Advantage",
    skipLink: "Skip to main content",
    nav: {
      home: "Home",
      services: "Services",
      about: "About",
      contact: "Contact",
    },
    navLabel: "Main",
    menuOpen: "Menu",
    menuClose: "Close menu",
    bookCall: "Book a U.S. Expansion Call",
    bookCallShort: "Book a call",
    languageLabel: "Language",
    footerTagline:
      "U.S. market entry and sales leadership for established B2B companies.",
    footerLocation: "Based in Florida · English and French",
    footerNavLabel: "Footer",
    privacy: "Privacy",
    opensInNewTab: "(opens in a new tab)",
  },
  home: {
    h1: "Build your first U.S. sales pipeline",
    intro:
      "Upscale Advantage helps established B2B companies bring a proven product or service to the United States. We work with you to decide which buyers to pursue, adapt your offer for the U.S. market, and lead the outreach and follow-up that move conversations forward.",
    languages: "Based in Florida, we work with your team in English or French.",
    secondaryCta: "Explore the 90-Day U.S. Launch",
    problem: {
      heading:
        "You have customers at home. Where should you start in the U.S.?",
      body: [
        "A U.S. expansion raises practical questions. Which buyers are most likely to need what you sell? Will the message that works at home land with them? Should you sell directly or work with a partner?",
        "We help you answer those questions through market research and conversations with U.S. buyers. We focus on industrial and manufacturing businesses, construction technology, and B2B software and AI.",
      ],
    },
    first90: {
      heading: "What we do in the first 90 days",
      steps: [
        {
          title: "Define the offer.",
          body: "Choose a priority customer segment, clarify the problem you solve for those buyers, and adapt how you present your offer.",
        },
        {
          title: "Test it with buyers and partners.",
          body: "Build a target list, lead outreach and discovery, and use buyer feedback to refine the message and qualify opportunities.",
        },
        {
          title: "Build the pipeline.",
          body: "Track conversations, follow up, and help move qualified opportunities toward proposals. At the end of the launch, see where there’s interest, what buyers are asking for, and which opportunities deserve your time next.",
        },
      ],
      link: "See how the 90-Day U.S. Launch works",
    },
    stages: {
      heading: "Work with us at the stage you’re in",
      services: [
        {
          key: "assessment",
          name: "U.S. Market Entry Assessment",
          summary: "Decide which customers to target and how to approach them.",
        },
        {
          key: "launch",
          name: "90-Day U.S. Launch",
          summary:
            "Put your offer in front of U.S. buyers and build your first pipeline.",
        },
        {
          key: "fractional-cro",
          name: "Fractional CRO",
          summary:
            "Bring in a commercial leader to run U.S. sales and partnerships.",
        },
        {
          key: "sales-operations",
          name: "Managed Sales Operations",
          summary:
            "Give your sales team support with prospecting, CRM, and follow-up.",
        },
      ],
    },
    founders: {
      heading: "Meet Stephan and Kim",
      body: [
        "Stephan Morin leads market strategy, sales, and partnerships. Kim Grégoire leads launch operations and client coordination. You work directly with both founders, from the first market decision through the follow-up that keeps opportunities moving.",
      ],
      link: "Get to Know Us",
    },
    closing: {
      heading: "Where would you like to take your business in the U.S.?",
      body: "Tell us what you sell, where it’s working today, and what you’d like to achieve in the United States.",
    },
  },
  services: {
    h1: "U.S. market entry and sales leadership",
    intro:
      "Get the support you need to decide where to enter, launch with a focused sales effort, or grow the U.S. business you’ve already started.",
    onThisPage: "Services on this page",
    receiveLabel: "What you receive",
    details: [
      {
        key: "assessment",
        anchor: "market-entry-assessment",
        name: "U.S. Market Entry Assessment",
        audience: "For companies deciding where and how to enter.",
        body: "We review your product, existing customers, and sales approach to identify where you have the strongest case for entering the U.S. We assess how to reach those buyers through direct sales and potential channel partners.",
        receive:
          "Priority customer segments and buyer profiles, recommendations on U.S. positioning and pricing, an initial list of target accounts and potential partners, and a 90-day action plan.",
        cta: "Discuss a Market Entry Assessment",
      },
      {
        key: "launch",
        anchor: "90-day-us-launch",
        name: "90-Day U.S. Launch",
        audience: "For companies ready to put a proven offer in front of U.S. buyers.",
        body: "We work as an extension of your team to choose where to focus, adapt your sales materials, lead outreach, qualify opportunities, and bring you into buyer or partner conversations where your expertise can help.",
        receive:
          "A U.S.-ready offer, direct buyer feedback, and a shared pipeline with next steps.",
        cta: "Explore the 90-Day U.S. Launch",
      },
      {
        key: "fractional-cro",
        anchor: "fractional-cro",
        name: "Fractional CRO",
        audience: "For companies that need ongoing leadership for U.S. sales.",
        body: "Stephan serves as your fractional Chief Revenue Officer, working alongside your leadership team to set commercial priorities, lead key buyer and partner conversations, and move qualified opportunities through proposals and negotiations.",
        extra:
          "Kim supports the work through prospecting operations, CRM, and coordination.",
        cta: "Discuss Fractional CRO Support",
      },
      {
        key: "sales-operations",
        anchor: "managed-sales-operations",
        name: "Managed Sales Operations",
        audience:
          "For companies with a sales leader who needs more support behind the pipeline.",
        body: "We research target accounts, qualify leads, maintain your CRM, and coordinate follow-up.",
        extra:
          "Your sales leader gets a current view of what’s active, who owns each next step, and where deals are stalled.",
        cta: "Discuss Sales Operations Support",
      },
    ],
    start: {
      heading: "Where should we start?",
      body: "If you’re deciding which part of the market to pursue, start with the assessment. If you have a proven offer and are ready to test it with U.S. buyers, let’s talk about the 90-Day U.S. Launch.",
    },
  },
  launch: {
    h1: "Your first 90 days in the U.S. market",
    intro:
      "Bring your offer to U.S. buyers with a team that can lead the work. We help you choose where to start, test your positioning in real conversations, and build a pipeline your team can act on.",
    phasesHeading: "How the 90 days work",
    workLabel: "Work",
    deliverableLabel: "Deliverable",
    phases: [
      {
        days: "Days 1–30",
        title: "Prepare the offer",
        work: "Review what works in your home market, choose a U.S. segment, refine the offer, and build initial buyer and partner lists.",
        deliverable: "U.S. positioning, target list, and outreach plan",
      },
      {
        days: "Days 31–60",
        title: "Get in front of buyers",
        work: "Launch outreach, run discovery conversations, and adjust messaging based on the problems and objections you hear.",
        deliverable:
          "Direct buyer feedback, updated messaging, and a record of active conversations",
      },
      {
        days: "Days 61–90",
        title: "Advance opportunities",
        work: "Follow up, qualify opportunities, develop partner conversations, and help prepare proposals when there’s a fit.",
        deliverable:
          "Pipeline with owners and next steps, plus priorities for the next quarter",
      },
    ],
    team: {
      heading: "What we need from your team",
      body: "A point person, access to existing sales materials, and time with the people who know your product and customers. We agree upfront on who handles outreach, who joins buyer meetings, and who approves pricing and proposals.",
    },
    cta: "Discuss Your U.S. Launch",
  },
  about: {
    h1: "Meet the team behind your U.S. expansion",
    intro:
      "We started Upscale Advantage to help companies take what they already do well and sell it in the United States. That means understanding your business well enough to explain it to a new buyer, asking the right questions in a sales conversation, and following through on what happens next.",
    founders: [
      {
        name: "Stephan Morin",
        role: "Market Strategy, Sales & Partnerships",
        bio: [
          "Stephan began his career as a programmer analyst and went on to lead businesses and commercial operations across technology, real estate, and financial services. He has led North American commercial development for a Swiss-headquartered technology company, working with customers, technical teams, and international leadership from the first discovery conversation through proposals and project planning.",
          "At Upscale Advantage, Stephan works with founders and executives to decide where to enter the U.S. market, shape offers for American buyers, and lead sales and partnership conversations.",
        ],
      },
      {
        name: "Kim Grégoire",
        role: "Launch Operations & Client Coordination",
        bio: [
          "Kim turns the commercial plan into weekly work. She organizes prospecting and follow-up, manages the CRM, coordinates campaign and delivery resources, and keeps clients informed about what’s moving and where a decision is needed.",
        ],
      },
    ],
    working: {
      heading: "What it’s like to work with us",
      body: "You work directly with Stephan and Kim. Together, we agree on which buyers to pursue, how we’ll approach them, and who makes decisions about pricing and proposals. As the work progresses, we share what we’re hearing from the market and where we think your team should spend its time.",
    },
  },
  contact: {
    h1: "Let’s talk about your U.S. expansion",
    intro:
      "Tell us what you sell, where it’s working today, and what you want to accomplish in the United States. On the first call, we’ll talk through your goals, what you’ve tried so far, and which starting point makes sense for your business.",
    booking: {
      heading: "Book a U.S. Expansion Call",
      languages: "Calls are available in English and French.",
      emailFallback:
        "Online booking isn’t available yet. Email us to arrange a call:",
      formFallback:
        "Online booking isn’t available yet. Send us a message below and we’ll reply to arrange a call.",
      unavailable:
        "Online booking isn’t available yet. Please check back soon.",
    },
    form: {
      heading: "Send us a message",
      intro: "Fields marked required must be completed.",
      fields: {
        name: "Full name",
        email: "Work email",
        goal: "What would you like to accomplish in the U.S.?",
        goalHint: "What you sell, where it’s working today, and your U.S. goals.",
        website: "Company website",
        websiteHint: "For example, example.com",
        service: "Service of interest",
        serviceNone: "Not sure yet",
        language: "Preferred language",
        languageNone: "No preference",
        languageEn: "English",
        languageFr: "French",
      },
      required: "required",
      optional: "optional",
      submit: "Send Inquiry",
      submitting: "Sending…",
      privacyNote: "How we handle your information:",
      errors: {
        summary: "Please correct the following before sending:",
        nameRequired: "Enter your full name.",
        nameTooLong: "Your name must be 120 characters or fewer.",
        emailRequired: "Enter your work email.",
        emailInvalid: "Enter an email address in the format name@company.com.",
        emailTooLong: "Your email must be 254 characters or fewer.",
        goalRequired: "Tell us what you would like to accomplish in the U.S.",
        goalTooShort: "Please add a little more detail (at least 20 characters).",
        goalTooLong: "Please keep your message to 4,000 characters or fewer.",
        websiteInvalid: "Enter a website address, for example example.com.",
        serviceInvalid: "Choose a service from the list.",
        languageInvalid: "Choose a language from the list.",
      },
      success: {
        heading: "Message received",
        body: "Thanks for reaching out to Upscale Advantage. We’ve received your message.",
        bookLink:
          "If you’d like to choose a time to speak with us, you can book a U.S. Expansion Call.",
      },
      failure: {
        heading: "Your message wasn’t sent",
        body: "Something went wrong on our side and your message was not delivered. Your answers are still in the form. Please try sending it again in a moment.",
        bookingAlternative: "You can also book a U.S. Expansion Call directly.",
        emailAlternative: "You can also email us at",
      },
      unavailable: {
        heading: "The inquiry form isn’t available yet",
        email: "Please email us instead:",
        booking: "Please book a U.S. Expansion Call instead.",
        none: "Online inquiries will open soon. Please check back shortly.",
      },
    },
  },
  privacy: {
    h1: "Privacy",
    pendingLabel: "Pending approval",
    pendingBody:
      "Our privacy policy is being finalized and will be published on this page once it has been approved. It is not yet in effect.",
    pendingContact: "If you have a question about your information, email us at",
  },
  notFound: {
    h1: "Page not found",
    body: "The page you’re looking for doesn’t exist or has moved.",
    home: "Go to the homepage",
  },
  launchTeaser: { label: "Flagship engagement" },
};

export default en;
