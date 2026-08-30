import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "my-day-app",
    title: "My Day App",
    category: "UX/UI Design · UX Research",
    year: "2025",
    summary:
      "A friendly and personalised cycle-tracking application designed to make health tracking feel simpler, more comfortable, and emotionally engaging.",
    tagline:
      "A personalised menstrual health-tracking experience that uses emotional design, customisable themes, and clear user journeys to encourage consistent daily use.",
    coverImage: "/Image/project/mydayapp/My_day_app.webp",
    coverAlt:
      "My Day App mobile screens showing a personalised menstrual health-tracking experience",
    mediaFit: "contain",
    coverFrameless: true,
    figmaUrl:
      "https://www.figma.com/design/xGKsLIgdGDuyTU7jFI8y5k/MyDay_Appilcation?node-id=0-1&t=NiGF4MwSGbb6L5NB-1",
    figmaAriaLabel: "Open the My Day App Figma design in a new tab",
    role: "UX/UI Designer",
    timeline: "1 Week · November 2025",
    focus: "UX Research, Emotional Design, Mobile UI",
    tools: ["Figma"],
    skills: [
      "Figma",
      "UX/UI Design",
      "UX Research",
      "Emotional Design",
      "Mobile App Design",
      "Progressive Disclosure",
      "Gamification",
      "Design Systems",
      "User Flow",
      "Prototyping",
      "Personalisation",
      "Health Tech",
    ],
    featured: true,
    modalOnly: true,
    experienceType: "academic",
    overviewTitle: "Project Overview",
    overviewBody:
      "My Day App is a menstrual health-tracking concept designed to make personal health management feel less clinical, less complicated, and easier to use consistently. The project combines clear health information with emotional design, customisable pet themes, and goal-based personalisation. Users can shape the experience around their needs, whether they want to track their cycle, prepare for pregnancy, or monitor pregnancy-related information.",
    sections: [
      {
        title: "The Problem",
        body: "Many menstrual cycle-tracking applications present health information through interfaces that feel complex, formal, or emotionally distant. This can make users feel overwhelmed and reduce their motivation to record information consistently. When users stop logging their data, the application becomes less helpful and cannot provide a clear picture of their cycle or health patterns. The design challenge was therefore not only to display information, but also to create an experience that users would feel comfortable returning to.",
      },
      {
        title: "The Solution",
        body: "My Day App uses emotional design and personalisation to transform routine health tracking into a friendlier daily experience. It is not presented as a medical diagnostic tool.",
        points: [
          "Customisable pet-themed interfaces",
          "Optional dark mode for visual comfort",
          "Goal-based onboarding",
          "Simplified health questions",
          "Clear cycle-status summaries",
          "Visual calendar tracking",
          "Gamification and emotional encouragement",
        ],
        steps: ["Track Period", "Try to Conceive", "Track Pregnancy"],
        subsections: [
          {
            title: "Goal-aware experience",
            body: "The interface adapts its content and recommendations according to the selected goal.",
          },
        ],
      },
      {
        title: "UX Research & Design Direction",
        body: "The project focused on reducing cognitive load and making health tracking feel more approachable. Information is revealed gradually instead of presenting every health question and feature at once.",
        points: [
          "Progressive Disclosure",
          "Aesthetic-Usability Effect",
          "Personalisation",
          "Emotional Design",
          "Recognition Rather Than Recall",
          "Clear Visual Hierarchy",
          "Consistent Feedback",
        ],
        subsections: [
          {
            title: "Design objective",
            body: "Create a cycle-tracking experience that feels supportive and personal without hiding important health information.",
          },
        ],
      },
      {
        title: "Onboarding & Personalisation",
        body: "The onboarding experience begins by asking users what they want to achieve with the application. Rather than assuming that every user has the same objective, the application offers goal options such as cycle tracking, preparing for pregnancy, and pregnancy tracking. It then asks essential health questions—including birth year and cycle regularity—through choice-based controls that minimise typing and reduce effort.",
        points: [
          "One clear question at a time",
          "Choice-based answers",
          "Minimal text input",
          "Visible progress",
          "Plain and friendly language",
          "Content adapted to the selected goal",
        ],
        images: [
          {
            src: "/Image/project/mydayapp/Onboarding.png",
            alt: "My Day App onboarding screens showing goal selection and health questions",
            width: 1178,
            height: 348,
            caption:
              "Goal-based onboarding designed to personalise the experience while reducing cognitive load.",
          },
        ],
        subsections: [
          {
            title: "UX Principle: Progressive Disclosure",
            body: "The flow introduces only the information needed for the current decision, helping users move forward without feeling overwhelmed.",
          },
        ],
      },
      {
        title: "Dashboard & Gamification",
        body: "The dashboard presents the user’s current cycle status through friendly visual summaries rather than dense medical information. Users can select pet-inspired themes—such as dog, cat, or bird—to create a stronger emotional connection with the application. The dashboard also uses light gamification and status updates to encourage regular check-ins without making the experience feel competitive or judgmental.",
        points: [
          "Current cycle-status summary",
          "Personalised visual theme",
          "Emotional encouragement",
          "Accessible overview of daily information",
          "Clear priority actions",
        ],
        images: [
          {
            src: "/Image/project/mydayapp/DashboardGamification.png",
            alt: "My Day App dashboard with cycle status and customisable pet theme",
            width: 632,
            height: 446,
            caption:
              "A personalised dashboard combining cycle status, emotional design, and lightweight gamification.",
          },
        ],
        subsections: [
          {
            title: "UX Principle: Aesthetic-Usability Effect",
            body: "A calm visual language helps the product feel approachable while preserving clear, useful daily information.",
          },
        ],
      },
      {
        title: "Tracking & Calendar",
        body: "The calendar allows users to understand cycle information over time through simple visual markers and status indicators. Instead of requiring users to interpret complicated charts, the design uses recognisable calendar patterns and clear visual states to communicate important dates and recorded symptoms. The tracking flow is designed to make daily logging quick and repeatable.",
        points: [
          "Cycle dates",
          "Symptom logging",
          "Visual status indicators",
          "Historical tracking",
          "Simplified daily updates",
          "Easy recognition of patterns",
        ],
        images: [
          {
            src: "/Image/project/mydayapp/TrackingCalendar.png",
            alt: "My Day App cycle-tracking calendar with visual status indicators",
            width: 843,
            height: 433,
            caption:
              "A calendar-based tracking experience designed for quick daily updates and clear pattern recognition.",
          },
        ],
      },
      {
        title: "Design System",
        body: "A consistent design system was created to support a calm, friendly, and recognisable mobile experience. It defines colour roles, typography hierarchy, buttons and input states, cards and containers, spacing rules, status colours, dark and light theme behaviour, and reusable mobile components. The system helps maintain consistency across onboarding, dashboard, calendar, and tracking flows.",
        images: [
          {
            src: "/Image/project/mydayapp/DesignSystem.png",
            alt: "My Day App design system showing colours, typography, and UI components",
            width: 766,
            height: 131,
            caption:
              "The My Day App design system establishes consistent colours, typography, components, and interaction states.",
          },
        ],
      },
      {
        title: "Iconography & Emotional Design",
        body: "The iconography was designed to make health-related actions easy to recognise while preserving the application’s friendly personality. Pet-themed visual elements are emotional touchpoints rather than pure decoration: they help the experience feel less formal and encourage users to return regularly.",
        points: [
          "Stroke weight",
          "Visual scale",
          "Corner treatment",
          "Colour usage",
          "Meaning",
          "Interaction states",
        ],
        images: [
          {
            src: "/Image/project/mydayapp/Iconography.png",
            alt: "My Day App iconography and pet-themed visual elements",
            width: 874,
            height: 657,
            caption:
              "Friendly and consistent iconography supports recognition while reinforcing the application’s emotional identity.",
          },
        ],
      },
      {
        title: "Key Learning",
        body: "This project strengthened my understanding of how emotional design can support usability and long-term engagement. I learned that health applications need more than accurate information: they must also help users feel safe, understood, and motivated to interact with the product consistently.",
        points: [
          "Structuring personalised onboarding",
          "Applying Progressive Disclosure",
          "Designing reusable mobile components",
          "Balancing emotional visuals with clear information",
          "Creating goal-based user journeys",
          "Maintaining consistency through a design system",
          "Communicating sensitive health information carefully",
        ],
        subsections: [
          {
            title: "Closing statement",
            body: "My Day App demonstrates how thoughtful UX and emotional design can make routine health tracking feel more supportive, approachable, and personal.",
          },
        ],
      },
    ],
  },
  {
    slug: "skin-analysis-line-oa",
    title: "Wela Skin AI",
    shortTitle: "Wela",
    subtitle: "AI-Assisted Product Prototype",
    category: "AI Prototype · API Integration · Full-Stack Experimentation",
    year: "2026",
    summary:
      "Built an end-to-end AI-assisted prototype combining front-end and back-end development, API integration, AI model experimentation, and recommendation logic.",
    coverImage: "/Image/project/skincare/skincare-2.png",
    coverAlt:
      "Wela prototype screens showing image submission, skin analysis results, and skincare recommendations",
    mediaFit: "contain",
    figmaUrl:
      "https://www.figma.com/design/BsvwxxlCfFjCeoorvKcg1f/Skincare-flow?node-id=0-1&t=qCgvdS8ScJ6qGrms-1",
    figmaAriaLabel: "Open the AI Skin Analysis Figma design in a new tab",
    githubLinks: [
      {
        url: "https://github.com/Jojor1905/wela-liff-prototype",
        label: "View LIFF Prototype",
        ariaLabel: "Open Wela LIFF Prototype on GitHub",
      },
      {
        url: "https://github.com/Jojor1905/wela-skin-ai",
        label: "View AI Repository",
        ariaLabel: "Open Wela Skin AI repository on GitHub",
      },
    ],
    role: "Contributed to front-end, back-end, API integration, and AI prototype development",
    timeline: "2026",
    focus: "Allmass Idea Co., Ltd. · Internship Project",
    tools: [
      "Front-end Prototype Development",
      "Back-end Prototype Development",
      "FastAPI",
      "REST API",
      "AI Model Training",
      "Computer Vision",
      "Image Analysis",
      "LINE LIFF",
      "ChatGPT Codex CLI",
    ],
    featured: true,
    experienceType: "internship",
    organisation: "Allmass Idea Co., Ltd.",
    contextLabel: "Allmass Idea Co., Ltd. Internship Project",
    homepagePriority: 90,
    homepageDetailPage: true,
    numberOverview: true,
    overviewTitle: "Overview",
    overviewBody:
      "Wela Skin AI explored how facial analysis and user-provided information could be combined to support personalised skincare recommendations. My work focused on translating the concept into an end-to-end technical prototype by connecting the interface, backend API, AI model, and recommendation logic. This was an internship prototype project, not a production system.",
    sections: [
      {
        title: "From User Input to Recommendation",
        body: "The prototype connected multiple components rather than treating the AI model as a standalone feature. The confirmed flow begins in LINE LIFF, gathers consent and a face photo, sends the image for analysis, combines the result with questionnaire responses, and returns personalised product recommendations.",
        steps: [
          "LINE LIFF",
          "Consent",
          "Face Photo",
          "API /predict",
          "AI Skin Analysis",
          "Questionnaire",
          "Recommendation Logic / Product API",
          "Personalised Recommendations",
        ],
      },
      {
        title: "System Flow",
        body: "The system flow connects the user-facing LINE LIFF experience to the front-end prototype, backend API, AI analysis model, questionnaire data, and product recommendation logic. The flow diagram documents the prototype’s major handoffs rather than an enterprise architecture.",
        images: [
          {
            src: "/Image/project/skincare/wela-flow.png",
            alt: "Wela system workflow from LINE LIFF and consent through API analysis and product recommendations",
            width: 1055,
            height: 1491,
            openable: true,
            caption:
              "System flow — LINE LIFF, FastAPI backend, AI analysis, and recommendation logic work together as one prototype workflow.",
          },
        ],
      },
      {
        title: "Front-end & User Input",
        body: "I developed parts of the front-end prototype to guide users through consent, face-photo submission, questionnaire responses, analysis status, and recommendation results. The interface needed to make the technical flow understandable and usable while collecting the inputs required by the prototype.",
        images: [
          {
            src: "/Image/project/skincare/Skincare1.png",
            alt: "Wela skincare prototype screens showing analysis results and product recommendation context",
            width: 1024,
            height: 768,
            openable: true,
            caption:
              "User-facing prototype — interface screens communicate the analysis concept and provide a path toward a skincare plan.",
          },
        ],
      },
      {
        title: "Back-end & API Integration",
        body: "I developed parts of the back-end prototype and connected the front end to the analysis service through an API. The confirmed prototype flow sends a face image through the /predict endpoint, receives a structured AI result, and passes that result into the recommendation flow. Separating the interface from the processing layer made the prototype easier to test and iterate component by component.",
        steps: [
          "Front-end request",
          "API endpoint",
          "Model processing",
          "Structured response",
          "Recommendation flow",
        ],
      },
      {
        title: "AI Prototype",
        body: "I experimented with training an AI prototype model to analyse facial images and identify selected skin concerns. The model was integrated as an experimental component of the product flow; this project does not claim production accuracy, medical validity, or dermatological diagnosis.",
      },
      {
        title: "Recommendation Logic",
        body: "The product experience did not end at the AI output. The prototype combined the AI result with questionnaire information and rule-based recommendation logic, then used product data to present suitable skincare recommendations. This showed me that AI is one component inside a larger product and business workflow.",
        steps: [
          "AI analysis result",
          "Questionnaire responses",
          "Rule-based recommendation logic",
          "Product API",
          "Recommendation result",
        ],
      },
      {
        title: "My Contribution",
        body: "I contributed across the prototype rather than working only on the interface. My work included front-end and back-end prototype development, API communication, AI model training and experimentation, implementation, and debugging. I also used ChatGPT Codex CLI as a development assistant for technical research, implementation guidance, debugging, and understanding unfamiliar parts of the stack.",
        points: [
          "Developed parts of the front-end prototype",
          "Developed parts of the back-end prototype",
          "Integrated API communication",
          "Trained and experimented with the AI prototype model",
          "Implemented and debugged connected prototype components",
          "Used ChatGPT Codex CLI to support technical research and learning",
        ],
      },
      {
        title: "What I Had to Figure Out",
        body: "The main challenge was connecting several unfamiliar prototype components into a flow that could be tested end to end. I worked through request and response handling, model-output integration, recommendation logic, and debugging across the front end, backend, and AI workflow.",
      },
      {
        title: "Limitations & Learnings",
        body: "This project was an exploratory prototype rather than a production system. It helped me understand that building an AI-enabled product requires more than training a model—the model must fit into a reliable flow of user input, APIs, business logic, and understandable outputs. The experience strengthened my confidence in learning unfamiliar technical components through research, experimentation, and debugging.",
        subsections: [
          {
            title: "Portfolio connection",
            body: "Punto focused on understanding and redesigning an operational process. Wela helped me explore the next step: connecting multiple technical components into an AI-assisted product prototype.",
          },
        ],
      },
    ],
  },
  {
    slug: "sketch2spec",
    title: "Sketch2Spec",
    contextLabel: "SCG Industry Challenge",
    category: "PropTech · AI Concept",
    year: "2026",
    summary:
      "An AI-assisted concept exploring how rough floor-plan sketches can be transformed into clearer digital representations for design and material-planning use.",
    coverImage: "/Image/project/SCG/SCG-1.png",
    coverAlt: "Sketch2Spec project concept presentation",
    mediaFit: "contain",
    role: "UX/UI Designer & Product Concept Developer",
    timeline: "Academic / Industry Challenge Project · 2026",
    tools: [
      "Figma",
      "FigJam",
      "Python",
      "Computer Vision",
      "GroundingDINO",
      "SAM",
      "YOLO",
      "Three.js",
      "AI-assisted research tools",
    ],
    featured: true,
    experienceType: "academic",
    overviewTitle: "Project Overview",
    overviewBody:
      "Sketch2Spec is an AI-assisted PropTech concept developed for an SCG Industry Challenge. The project explores how rough two-dimensional floor-plan sketches could be interpreted and transformed into clearer digital representations to support design exploration and material-planning activities.",
    sections: [
      {
        title: "Problem / Challenge",
        body: "Early floor-plan sketches can be incomplete, inconsistent, or difficult for non-specialists to interpret. Turning those early ideas into structured visual information may require additional effort and can make design discussions or material-planning exploration harder to communicate clearly.",
      },
      {
        title: "Project Objective",
        body: "The project explored how a more approachable digital concept could help people move from a rough spatial idea toward a clearer representation. The goal was to make early design exploration easier to understand while keeping the concept focused on support, review, and communication rather than automated certainty.",
      },
      {
        title: "Proposed Solution",
        body: "Sketch2Spec combines AI-assisted image interpretation, computer vision, and digital visualisation to explore how rough floor-plan inputs could become clearer, editable-looking digital outputs. The concept focuses on making spatial ideas more tangible for discussion, design exploration, and material-planning use without exposing a detailed processing sequence.",
        images: [
          {
            src: "/Image/project/SCG/SCG2.png",
            alt: "Project concept",
            width: 815,
            height: 428,
            caption: "Project concept",
          },
        ],
      },
      {
        title: "Key Features / Concept Highlights",
        body: "The concept was framed around an understandable, user-centred workspace rather than a technical tool for specialists.",
        points: [
          "AI-assisted interpretation of rough floor-plan inputs",
          "Clearer digital visualisation for early spatial exploration",
          "A review-oriented approach that keeps people in control of the concept",
          "Material-planning exploration presented through a more tangible visual context",
          "Plain-language interface direction for people without complex design software experience",
        ],
        images: [
          {
            src: "/Image/project/SCG/SCG3.png",
            alt: "Prototype overview",
            width: 1883,
            height: 937,
            caption: "Prototype overview",
          },
        ],
      },
      {
        title: "My Role and Contribution",
        body: "I helped shape the concept from the initial problem framing through to its UX/UI direction and visual communication. My work focused on making the technical idea understandable as a user-centred product concept.",
        points: [
          "Product concept development",
          "UX/UI design",
          "Problem framing and user research",
          "Interface prototyping",
          "AI and computer-vision research",
          "Visual communication and presentation design",
        ],
      },
      {
        title: "Design and Development Approach",
        body: "The approach combined product thinking with UX/UI exploration and high-level AI research. I focused on clarifying the problem, considering where computer vision could support the concept, and translating the opportunity into an interface direction that communicates system intent, user control, and visual hierarchy without depending on a detailed technical workflow.",
      },
      {
        title: "Tools & Technologies",
        body: "Figma, FigJam, Python, Computer Vision, GroundingDINO, SAM, YOLO, Three.js, and AI-assisted research tools were used to support concept development, design exploration, and technology research.",
      },
      {
        title: "Outcome / Key Learning",
        body: "The project strengthened my experience in connecting product thinking, UX/UI design, and emerging AI technologies within an industry-focused challenge. It also helped me practise framing technical possibilities responsibly, designing for review and clarity, and presenting a complex concept in a concise, user-centred way.",
      },
    ],
  },
  {
    slug: "kombatx-ai",
    title: "KombatX.ai — AI Sports Analytics Prototype",
    shortTitle: "KombatX.ai",
    category: "Sports analytics · Computer vision",
    year: "2026",
    summary:
      "An AI-assisted sports analytics prototype exploring how computer vision can support Muay Thai performance analysis.",
    coverImage: "/projects/kombatx-ai.svg",
    coverAlt:
      "KombatX.ai sports analytics dashboard with match timelines and performance panels",
    video: "/videos/projects/kombatx-preview.mp4",
    figmaUrl:
      "https://www.figma.com/design/mYrgs4ChCUfCzLrhAyGH06/Konbatx.ai?node-id=0-1&t=g8KJOTv5NYIXX7yt-1",
    prototypeLink: {
      url: "https://kombatx-ai-frontend.vercel.app",
      label: "View Prototype",
      ariaLabel: "Open the KombatX.ai prototype in a new tab",
      icon: "/Image/project/kombat/logo-kombat.svg",
      iconAlt: "KombatX.ai",
    },
    role: "AI Researcher & Prototype Model Trainer",
    timeline: "Academic Project · 2026",
    tools: [
      "Roboflow",
      "YOLO",
      "Computer Vision",
      "Object Detection",
      "Dataset Preparation",
      "Image Annotation",
      "AI Research",
      "Prototype Model Training",
    ],
    featured: true,
    experienceType: "internship",
    organisation: "Allmass Idea",
    contextLabel: "Allmass Idea Internship Project",
    overviewTitle: "Project Overview",
    overviewBody:
      "This project explored how AI and computer vision could be applied to sports analytics for Muay Thai. My contribution focused on AI research and prototype model training. I researched object-detection approaches, prepared a dataset of 500 images, labelled the dataset in Roboflow, and used YOLO to train an early-stage prototype model for concept validation.",
    sections: [
      {
        title: "AI Research & Dataset Preparation",
        subsections: [
          {
            title: "Research Focus",
            body: "Researched AI and computer vision approaches relevant to sports analytics and object detection, with a focus on how they could support Muay Thai performance analysis.",
          },
          {
            title: "Dataset Preparation",
            body: "Prepared a prototype dataset of 500 images, then labelled and annotated the dataset in Roboflow before training. Roboflow helped me organise and manage the training data throughout the preparation process.",
          },
        ],
      },
      {
        title: "Behind the AI: Data Pipeline & Training",
        body: "I worked through the dataset and training workflow step by step, from image preparation and annotation to early model testing.",
        images: [
          {
            src: "/Image/project/kombat/kombat1.png",
            alt: "KombatX.ai fight detection interface displayed across laptop and mobile screens",
            width: 1030,
            height: 677,
          },
          {
            src: "/Image/project/kombat/dat-label.png",
            alt: "Dataset labelling in Roboflow for the KombatX.ai prototype",
            width: 1724,
            height: 847,
            caption: "Dataset labelling in Roboflow",
          },
        ],
        subsections: [
          {
            title: "Data Collection & Sourcing",
            body: "Collected and reviewed Muay Thai imagery to create a practical starting point for training experiments.",
          },
          {
            title: "Data Processing & Annotation",
            body: "Labelled and annotated the 500-image dataset in Roboflow before training, using the platform to keep the data organised and ready for model experiments.",
          },
          {
            title: "AI Model Training",
            body: "Trained a prototype object-detection model using YOLO to explore detection in a Muay Thai context.",
          },
        ],
      },
      {
        title: "Key Contributions",
        points: [
          "Researched AI and computer vision approaches relevant to sports analytics and object detection.",
          "Prepared a prototype dataset of 500 images for training experiments.",
          "Labelled and annotated the dataset in Roboflow before model training.",
          "Used Roboflow to organise, manage, and prepare training data.",
          "Trained a prototype YOLO model to explore object detection in a Muay Thai context.",
          "Evaluated the prototype model to understand feasibility, limitations, and future improvement opportunities.",
        ],
      },
      {
        title: "Prototype Validation",
        subsections: [
          {
            title: "Early-stage Testing",
            body: "Used the trained model for early-stage prototype validation. The experiments helped me assess what was feasible, identify current limitations, and understand where further data and training would be needed.",
          },
        ],
      },
      {
        title: "Key Learning",
        body: "This project strengthened my understanding of dataset preparation, image annotation, object-detection training, and the practical limits of an early AI prototype.",
      },
    ],
  },
  {
    slug: "shade-route-map",
    title: "Shade Route Map",
    contextLabel: "KAIT International Program 2026",
    category: "Smart Navigation · AI Product",
    year: "2026",
    summary:
      "A shade-aware navigation concept for Bangkok University that recommends walking routes based on sunlight, shade coverage, and travel efficiency.",
    coverImage: "/Image/project/shaderoute/map1.png",
    coverAlt:
      "Shade Route Map interface showing a campus route with shade-aware navigation details",
    role: "UX/UI, route intelligence, and environmental comfort",
    timeline: "KAIT International Program · 2026",
    tools: ["Mapbox API", "SunCalc", "Gemini API"],
    featured: true,
    modalOnly: true,
    experienceType: "academic",
    overviewTitle: "Project Overview",
    overviewBody:
      "Shade Route Map is a smart campus navigation concept designed to help students and pedestrians choose more comfortable walking routes inside Bangkok University. Instead of focusing only on distance, the system also considers sunlight exposure, shade coverage, and real-time environmental conditions to recommend the most suitable route.",
    sections: [
      {
        title: "The Problem",
        body: "Traditional navigation tools usually optimise for time and distance, but they do not consider how hot or uncomfortable a walking route can be. For students walking across campus, direct sunlight can significantly affect comfort, energy, and the daily experience. This project explores how navigation can become more human-centred by integrating shade awareness into route recommendations.",
      },
      {
        title: "The Solution",
        body: "The system generates multiple route options and evaluates them based on shadow coverage, walking time, and route efficiency. Users can compare the fastest route, the most shaded route, and an optimal route that balances comfort with travel time.",
        points: ["Fastest Route", "Most Shaded Route", "Optimal Route"],
      },
      {
        title: "Technologies & Tools",
        body: "This concept combines mapping, solar-position analysis, and AI-assisted reasoning to create a more context-aware walking experience.",
        images: [
          {
            src: "/Image/project/shaderoute/map2.png",
            alt: "Shade Route Map technology overview showing mapping, solar analysis, and AI-assisted route reasoning",
            width: 1610,
            height: 902,
          },
        ],
        subsections: [
          {
            title: "Mapbox API",
            body: "Used for map rendering, route generation, distance calculation, and navigation-related spatial data.",
          },
          {
            title: "SunCalc",
            body: "Used to calculate real-time sun position, including sun altitude and azimuth, to estimate shadow conditions.",
          },
          {
            title: "Gemini API",
            body: "Used as an intelligent support layer for route analysis and personalised shade-aware recommendations.",
          },
        ],
      },
      {
        title: "Workflow / System Logic",
        body: "The workflow begins when a user enters a start location and destination. The system requests route options from Mapbox, then combines route geometry with real-time time and location data. SunCalc estimates sun position, while the shadow-calculation module checks building and tree data along each route segment. After evaluating the amount of shade available on each route, the system ranks the options and returns three recommendations: the fastest route, the most shaded route, and the optimal balanced route.",
        images: [
          {
            src: "/Image/project/shaderoute/map3.png",
            alt: "Shade Route Map workflow diagram from route request to shade-aware recommendations",
            width: 1562,
            height: 898,
          },
        ],
      },
      {
        title: "Use Case / User Journey",
        body: "The use case focuses on a student or pedestrian who wants to travel across campus more comfortably. The user searches for a destination, the system calculates multiple route options, performs shade analysis using time and environmental context, and then displays route recommendations. The user can review these options and choose the route that best fits their needs before starting navigation.",
        images: [
          {
            src: "/Image/project/shaderoute/map4.png",
            alt: "Shade Route Map user journey showing destination search, route analysis, and route selection",
            width: 1426,
            height: 896,
          },
        ],
      },
      {
        title: "Design / UX Value",
        body: "This project emphasises human-centred navigation. Instead of treating all users the same, it acknowledges that comfort, heat exposure, and walking experience are important decision factors. The concept aims to transform campus navigation from a purely functional utility into a more adaptive and user-aware experience.",
      },
      {
        title: "Outcome / Key Learning",
        body: "This project demonstrates how environmental data, mapping technology, and AI can be combined to improve everyday mobility. It also reflects an interest in designing intelligent systems that balance technical logic with real human needs.",
      },
    ],
  },
  /*
   * THESIS: Operational evidence leads; the page moves from observation to a proposed system rather than presenting interface polish as the outcome.
   * OWN-WORLD: Existing navy-and-ice editorial typography, open process lists, field evidence, and restrained diagram framing.
   * STORY: Recruiters see the current operation, traced pain points, proposed requirements, redesigned flow, and cautious contribution boundaries.
   * FIRST VIEWPORT: Punto, its restaurant-analysis focus, academic context, and field-observation photograph establish the evidence immediately.
   * FORM: A numbered case-study narrative with short explanation, visual evidence, and a concise insight at each stage.
   */
  {
    slug: "get-out-of-the-building",
    title: "Punto",
    shortTitle: "Punto",
    subtitle: "Restaurant Process & System Analysis",
    category: "Business Process Analysis · Systems Analysis",
    year: "2025",
    summary:
      "Analyzed the workflow of a real restaurant through field observation, identified operational pain points, and translated the findings into an improved process and system concept.",
    tagline:
      "From observing a restaurant’s current operation to defining requirements and a proposed connected workflow.",
    coverImage: "/Image/project/punto/get-out-1.jpg",
    coverAlt:
      "Punto project team speaking with restaurant staff during field observation",
    mediaFit: "cover",
    role: "Contributed to field observation, process analysis, requirements analysis, and system documentation",
    timeline: "May 2025",
    focus: "CS403 System Analysis and Design · Team Project",
    toolsLabel: "Analysis deliverables",
    tools: [
      "Business Flow",
      "Development Process Flowchart",
      "Business Use Case",
      "Detailed Use Case",
    ],
    skills: [
      "Workflow Analysis",
      "Process Improvement",
      "Requirements Analysis",
      "Systems Analysis",
      "Process Mapping",
      "Use Case Modelling",
      "Field Observation",
    ],
    featured: true,
    homepagePriority: 100,
    homepageDetailPage: true,
    numberOverview: true,
    experienceType: "academic",
    overviewTitle: "Overview",
    overviewBody:
      "Punto began with field observation of a real restaurant operation. The goal was to understand how orders, queues, kitchen communication, inventory, and payments were handled before proposing a more structured digital workflow. This was an academic system-analysis project based on real operational observation; the resulting system remained a proposed concept.",
    sections: [
      {
        title: "Understanding the Current Workflow",
        body: "Rather than starting with a system solution, we first mapped how the restaurant operated in practice and where information moved between customers, staff, kitchen operations, inventory, and payment. The observation covered customer ordering, queue and service handling, communication between the counter and kitchen, stock awareness, and payment.",
        images: [
          {
            src: "/Image/project/punto/business-flow.png",
            alt: "Current restaurant business flow showing store owner, cashier, and kitchen activities with observed workflow problems",
            width: 1491,
            height: 1055,
            label: "Current process",
            openable: true,
            caption:
              "Current process — the observed flow highlights where order details, stock information, billing, queue handling, and service handoffs could break down.",
          },
        ],
        subsections: [
          {
            title: "Process insight",
            body: "Mapping the operation before proposing technology made the relationships between front-counter work, kitchen preparation, stock decisions, and payment more visible.",
          },
        ],
      },
      {
        title: "Observation & Pain Points",
        body: "Several problems were not isolated UI issues. They came from information being passed manually between different parts of the operation.",
        impactPoints: [
          {
            title: "Order errors or forgotten orders",
            body: "Incomplete notes and manual communication could cause menu items, special requests, or entire orders to be missed during busy periods.",
          },
          {
            title: "Queue and service delays",
            body: "An unclear cooking sequence and inconsistent handoff status could slow preparation or leave completed items waiting to be served.",
          },
          {
            title: "Limited stock visibility",
            body: "Inaccurate shopping lists and limited records of frequently used ingredients made shortages and over-ordering harder to prevent.",
          },
          {
            title: "Payment or change mistakes",
            body: "Manual price calculation and incomplete order details could affect the final bill or lead to incorrect change.",
          },
          {
            title: "Disconnected order management",
            body: "Without a connected POS and order-management flow, the counter, kitchen, inventory, and sales records depended on separate manual handoffs.",
          },
        ],
      },
      {
        title: "From Pain Points to Requirements",
        body: "The observations were translated into proposed system requirements for the academic concept. These requirements were derived from the analysis and were not validated as production requirements in a live deployment.",
        impactPoints: [
          {
            title: "Centralized order management",
            body: "Keep order details and status in one structured flow instead of relying on separate handwritten or verbal handoffs.",
          },
          {
            title: "POS support",
            body: "Record selected items, calculate totals, and connect the order with payment and receipt information.",
          },
          {
            title: "Kitchen order visibility",
            body: "Present confirmed orders and queue details to kitchen staff in a clearer preparation sequence.",
          },
          {
            title: "Inventory and stock management",
            body: "Support stock updates and improve awareness of ingredient availability for operational decisions.",
          },
          {
            title: "Sales reporting",
            body: "Record completed sales so the restaurant can review daily activity through a more consistent source of information.",
          },
          {
            title: "Receipt and payment support",
            body: "Connect the final total, payment method, receipt, and queue number within the proposed order flow.",
          },
        ],
      },
      {
        title: "Designing the To-Be Workflow",
        body: "The proposed workflow connects customer and staff activity with shared order information across ordering, payment, kitchen preparation, queue handling, and sales records. Stock management is a connected capability derived from the business use case rather than a separate step in this process diagram.",
        steps: [
          "Customer / Staff",
          "POS / Order Management",
          "Payment / Receipt",
          "Kitchen Display / Queue",
          "Sales Reporting",
        ],
        images: [
          {
            src: "/Image/project/punto/dev-process-flow.png",
            alt: "Proposed restaurant process connecting customer ordering, POS, payment, kitchen display, queue handling, and sales recording",
            width: 1086,
            height: 1448,
            label: "Proposed process",
            openable: true,
            caption:
              "Proposed process — a to-be order flow connecting customer actions with POS support, receipts, kitchen visibility, queue handling, and sales recording.",
          },
        ],
        subsections: [
          {
            title: "Redesign principle",
            body: "The to-be workflow was designed around shared order information so that each operational step could refer to the same transaction rather than recreate it through a new manual handoff.",
          },
        ],
      },
      {
        title: "Proposed System",
        body: "The concept translated each workflow problem into a proposed capability. It describes a system direction for the academic project, not a production architecture.",
        impactPoints: [
          {
            title: "POS",
            body: "Supports structured order entry, total calculation, payment information, and receipt generation.",
          },
          {
            title: "Kitchen Display System",
            body: "Makes confirmed orders and queue details visible to kitchen staff for preparation and handoff.",
          },
          {
            title: "Inventory Management",
            body: "Supports stock updates and clearer awareness of ingredient availability.",
          },
          {
            title: "Sales & Reporting",
            body: "Records completed transactions and supports review of daily sales activity.",
          },
          {
            title: "Payment & Receipt Support",
            body: "Connects the order total with payment handling, a receipt, and a customer queue number.",
          },
        ],
      },
      {
        title: "System Design",
        body: "The analysis was documented at two levels: a business view of the main actors and system interactions, followed by a more detailed view of the take-order behavior. Each diagram can be opened at full size.",
        imageLayout: "gallery",
        images: [
          {
            src: "/Image/project/punto/business-usecase.png",
            alt: "Business use case for the proposed Punto restaurant management system",
            width: 1448,
            height: 1086,
            openable: true,
            caption:
              "Business Use Case — defines the major interactions between operational actors and the proposed restaurant system.",
          },
          {
            src: "/Image/project/punto/detail-usecase.png",
            alt: "Detailed take-order use case with system, activity, and sequence diagrams",
            width: 1086,
            height: 1448,
            openable: true,
            caption:
              "Detailed Use Case — breaks the take-order interaction into more detailed functional behavior.",
          },
        ],
      },
      {
        title: "My Contribution",
        body: "This was a team project. I participated in the restaurant field observation and contributed to identifying workflow pain points, analysing the process, supporting requirements analysis, and developing system-flow and diagram documentation with the team.",
        points: [
          "Participated in field observation of the restaurant operation",
          "Contributed to identifying operational pain points",
          "Worked on process and requirements analysis",
          "Supported system-flow and diagram development",
          "Collaborated on refining the team’s shared system documentation",
        ],
      },
      {
        title: "Limitations & Learnings",
        body: "This project taught me that operational problems often come from the way information moves through a process, not only from the interface itself. It also showed me the importance of understanding the current workflow before proposing technology.",
        subsections: [
          {
            title: "Limitation",
            body: "The proposed system remained an academic design concept and was not implemented or validated in a live restaurant environment.",
          },
        ],
      },
    ],
  },
];

export const routableProjects = projects.filter((project) => !project.modalOnly);

export function getProject(slug: string) {
  return routableProjects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = routableProjects.findIndex((project) => project.slug === slug);

  return {
    previous:
      routableProjects[
        (index - 1 + routableProjects.length) % routableProjects.length
      ],
    next: routableProjects[(index + 1) % routableProjects.length],
  };
}
