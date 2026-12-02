const env = import.meta.env;

export const projectCategories = [
  'All',
  'Full Stack + AI',
  'Full Stack',
  'Data Science + Analytics',
];

export const projects = [
  {
    id: 'project-foresight',
    featured: true,
    title: 'Project FORESIGHT',
    subtitle: 'Demand & Inventory Intelligence Platform (Zidio · NorthBay Living)',
    category: 'Data Science + Analytics',
    filterGroup: 'Data Science + Analytics',
    visualType: 'foresight',
    shortDescription:
      'End-to-end weekly SKU-level demand forecasting, rolling-origin backtesting, and stockout/overstock risk scoring platform with a 7-page Streamlit suite and Render-deployed FastAPI microservice.',
    problemSolved:
      'Retail operations teams need reliable SKU-level demand visibility, validated forecast accuracy vs. naive baselines, and actionable reorder/markdown triggers instead of ad-hoc spreadsheets.',
    mainFeatures: [
      'EDA on demand distributions, top movers, dead stock, seasonality, and promotion effects summarized into a client insight memo',
      '7-page interactive Streamlit operations dashboard for executive demand, inventory risk, and reorder planning',
      'FastAPI REST microservice exposing automated demand prediction, stockout/overstock risk scoring, and purchase-order (PO) generation endpoints with Swagger docs',
      'Reproducible pandas feature pipeline (lag, rolling, seasonality, promotion) backtested via WAPE and rolling-origin cross-validation',
      'Visualizations with matplotlib, seaborn, and Plotly; pipeline tested with pytest and API deployed to production on Render',
    ],
    technologies: [
      'Python',
      'pandas',
      'NumPy',
      'scikit-learn',
      'matplotlib',
      'seaborn',
      'Plotly',
      'Streamlit',
      'FastAPI',
      'pytest',
      'Render',
    ],
    architectureHighlights: [
      'Decouples reproducible pandas/scikit-learn forecasting & backtesting APIs (FastAPI on Render) from the 7-page interactive Streamlit executive suite.',
      'Validates predictive performance against a seasonal-naive baseline using WAPE and rolling-origin cross-validation before surfacing reorder recommendations.',
      'Automates purchase-order (PO) generation payloads and stockout/overstock risk scoring per SKU.',
    ],
    walkthrough: {
      overview:
        'Delivered during my Data Science & Analytics Internship at Zidio Development, Project FORESIGHT turns raw sales, inventory, and calendar data into an operational forecasting and PO planning platform.',
      dataFlow: [
        'Raw sales, inventory, and calendar datasets flow through a reproducible pandas cleaning and feature engineering pipeline (lag, rolling, seasonality, and promotion features).',
        'Models are evaluated via rolling-origin cross-validation against a seasonal-naive baseline using WAPE.',
        'The FastAPI microservice (deployed on Render with interactive Swagger docs) exposes prediction, risk-scoring, and PO generation endpoints.',
        'Operations and non-technical stakeholders explore forecasts, KPIs, and prioritized reorder/markdown actions inside the 7-page Streamlit dashboard.',
      ],
      engineeringFocus:
        'Production rigor in data science: reproducible pipelines, pytest verification, transparent baseline backtesting, and actionable PO/risk APIs.',
    },
    githubUrl: env.VITE_PROJECT_FORESIGHT_REPO || 'https://github.com/AryaRaj487567/foresight',
    liveUrl: env.VITE_PROJECT_FORESIGHT_DEMO || 'https://foresight-7by7nwep5uyzadbew3cvud.streamlit.app/',
    docsUrl: env.VITE_PROJECT_FORESIGHT_DOCS || 'https://foresight-service.onrender.com/docs',
  },
  {
    id: 'vertexlearn',
    featured: true,
    title: 'VertexLearn AI',
    subtitle: 'AI-Powered Learning Management System',
    category: 'Full Stack Development + Artificial Intelligence',
    filterGroup: 'Full Stack + AI',
    visualType: 'vertexlearn',
    shortDescription:
      'A full-stack AI-powered LMS pairing React/Vite, Node.js/Express, MongoDB, and Cloudinary with a RAG-based FastAPI + FAISS + Gemini AI Tutor microservice.',
    problemSolved:
      'Traditional learning platforms separate static course material from contextual doubt resolution, forcing learners to leave the platform to query complex lecture PDFs.',
    mainFeatures: [
      'Full-stack LMS delivering course management, enrollment, lectures, assessments, progress tracking, and user engagement features',
      'JWT-based authentication with protected routes and Cloudinary media asset integration',
      'RAG-based AI Tutor built with FastAPI, FAISS vector indexing, and Gemini API',
      'End-to-end semantic retrieval pipeline using embeddings and top-k similarity search over indexed lecture materials',
      'Persistent conversation history for contextual multi-turn AI tutor interactions',
    ],
    technologies: [
      'React.js',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Python',
      'FastAPI',
      'FAISS',
      'Gemini API',
      'JWT',
      'REST APIs',
      'Cloudinary',
    ],
    architectureHighlights: [
      'Decoupled two-service architecture: MERN core handles auth, courses, assessments, and progress while an independent FastAPI microservice orchestrates RAG inference.',
      'Embeddings + FAISS vector indexing + top-k similarity search ground Gemini API responses directly in indexed lecture chunks.',
      'Mongoose data models and JWT middleware secure student and instructor workflows alongside Cloudinary media management.',
    ],
    walkthrough: {
      overview:
        'VertexLearn AI bridges structured LMS workflows with retrieval-augmented AI tutoring by isolating vector indexing and LLM orchestration inside a dedicated Python FastAPI service.',
      dataFlow: [
        'Users authenticate via Express.js JWT middleware and access courses, lectures, and assessments backed by MongoDB/Mongoose and Cloudinary.',
        'Course materials are embedded and indexed into FAISS for fast top-k semantic similarity retrieval.',
        'Learner questions hit the FastAPI RAG pipeline, retrieve top-k relevant lecture chunks from FAISS, and generate grounded answers via Gemini API.',
        'Conversation history and learner progress remain synchronized across sessions.',
      ],
      engineeringFocus:
        'Clean service boundaries between the MERN core and Python RAG microservice keep API latency predictable and retrieval grounded in course material.',
    },
    githubUrl: env.VITE_PROJECT_VERTEXLEARN_REPO || '',
    liveUrl: env.VITE_PROJECT_VERTEXLEARN_DEMO || 'https://vertexlearn-ai.vercel.app/',
    docsUrl: '',
  },
  {
    id: 'enterprise-ecommerce',
    featured: true,
    title: 'Enterprise MERN E-Commerce Platform',
    subtitle: 'Full-Stack Commerce, Razorpay, Cloudinary & Admin Analytics',
    category: 'Full Stack Development',
    filterGroup: 'Full Stack',
    visualType: 'ecommerce',
    shortDescription:
      'An enterprise-oriented MERN e-commerce platform featuring role-based JWT + refresh-token rotation, 20+ RESTful endpoints, Razorpay (Test Mode), Cloudinary uploads, and SMTP password reset.',
    problemSolved:
      'Growing online storefronts need secure session management, role-based authorization, reliable payment state transitions, and centralized operational analytics.',
    mainFeatures: [
      'Role-based (Admin/Customer) authentication using JWT with refresh-token rotation',
      '20+ secure RESTful endpoints in Express.js covering full CRUD across catalog, cart, and order flows',
      'Razorpay integration for online payments (Test Mode) alongside Cash on Delivery support',
      'Cloudinary image storage & uploads and SMTP email service for password reset functionality',
      'Admin dashboard featuring sales and order analytics powered by MongoDB Atlas',
    ],
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Tailwind CSS',
      'JWT (Access + Refresh)',
      'Razorpay',
      'Cloudinary',
      'SMTP',
    ],
    architectureHighlights: [
      'Role-based access control + JWT refresh-token rotation protect 20+ Express.js REST endpoints.',
      'Integrates Razorpay payment verification, Cash on Delivery, Cloudinary asset management, and SMTP password-reset workflows.',
      'MongoDB Atlas pipelines power admin sales and order analytics.',
    ],
    walkthrough: {
      overview:
        'Architected end-to-end around production commerce workflows, separating customer storefront interactions from role-protected admin catalog, order, and analytics operations.',
      dataFlow: [
        'Admin and customer clients authenticate via JWT access tokens with refresh-token rotation; SMTP handles password-reset tokens.',
        'Product media uploads flow through Cloudinary while catalog, cart, and order CRUD run across 20+ Express.js endpoints.',
        'Checkout verifies Razorpay Test Mode signatures or Cash on Delivery confirmations before committing order states to MongoDB Atlas.',
      ],
      engineeringFocus:
        'Secure API authorization, reliable payment-to-order state transitions, and clean separation of storefront and admin workflows.',
    },
    githubUrl: env.VITE_PROJECT_ECOMMERCE_REPO || '',
    liveUrl: env.VITE_PROJECT_ECOMMERCE_DEMO || 'https://enterprise-ecommerce-mern-1.onrender.com',
    docsUrl: env.VITE_PROJECT_ECOMMERCE_API || 'https://enterprise-ecommerce-mern.onrender.com/api',
  },
  {
    id: 'medcore',
    featured: false,
    title: 'MedCore HMS',
    subtitle: 'Multi-Tenant Hospital Management SaaS (Internmo Pvt. Ltd.)',
    category: 'Full Stack Development',
    filterGroup: 'Full Stack',
    visualType: 'medcore',
    shortDescription:
      'A multi-tenant hospital management platform built with Next.js 15, TypeScript, Node.js/Express, MongoDB, Socket.IO, and Redis—shipped with Docker, Nginx, and GitHub Actions.',
    problemSolved:
      'Multi-clinic healthcare operations require strict tenant data isolation, real-time clinical/admin alerts, fast read performance, and standardized document generation.',
    mainFeatures: [
      'Multi-tenant architecture with hospitalId-scoped tenant isolation enforced by access-control middleware',
      'Digitized clinical and administrative workflows in Next.js 15 and TypeScript',
      'Real-time operational notifications via Socket.IO and Redis caching layer',
      'Automated PDF letterhead generation for hospital documents',
      'Containerized and automated delivery with Docker, Nginx, and GitHub Actions',
    ],
    technologies: [
      'Next.js 15',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Socket.IO',
      'Redis',
      'Docker',
      'Nginx',
      'GitHub Actions',
    ],
    architectureHighlights: [
      'Middleware enforces hospitalId-scoped tenant isolation on every protected clinical and administrative request.',
      'Combines Redis caching for low-latency lookups with Socket.IO event channels for instant staff notifications.',
      'Containerized with Docker behind Nginx and automated via GitHub Actions CI/CD.',
    ],
    walkthrough: {
      overview:
        'Built during my Full Stack Development Internship at Internmo Pvt. Ltd., MedCore HMS digitizes hospital operations on a strictly isolated multi-tenant architecture.',
      dataFlow: [
        'Next.js 15 TypeScript clients issue authenticated requests scoped to a specific hospitalId.',
        'Express.js access-control middleware validates tenant ownership before querying MongoDB or Redis cache.',
        'Workflow updates broadcast targeted Socket.IO notifications and trigger PDF letterhead generation when required.',
      ],
      engineeringFocus:
        'Strict multi-tenant security boundaries, low-latency caching, real-time synchronization, and reproducible Docker/Nginx CI/CD.',
    },
    githubUrl: env.VITE_PROJECT_MEDCORE_REPO || 'https://github.com/AryaRaj487567/MedCore-HMS',
    liveUrl: env.VITE_PROJECT_MEDCORE_DEMO || '',
    docsUrl: '',
  },
  {
    id: 'devhash',
    featured: false,
    title: 'DevHash / Hashnode',
    subtitle: 'MERN Blogging & Technical Publishing Platform',
    category: 'Full Stack Development',
    filterGroup: 'Full Stack',
    visualType: 'devhash',
    shortDescription:
      'A MERN blogging platform built with JWT authentication, Markdown editor/preview, draft-to-publish editorial workflow, and tag-based organization.',
    problemSolved:
      'Technical writers need a distraction-free Markdown authoring environment with clean draft management and structured tag discovery.',
    mainFeatures: [
      'JWT-authenticated author accounts and protected publishing routes',
      'Live Markdown editor paired with real-time formatted preview',
      'Draft and publish lifecycle management for iterative writing',
      'Tagging system and structured content organization in MongoDB',
      'Full CRUD REST APIs for creating, editing, and managing posts',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Markdown', 'REST API'],
    architectureHighlights: [
      'Clean editorial state model distinguishes private drafts from published articles at the API and database query layers.',
      'RESTful Express.js backend handles post CRUD, tag filtering, and author ownership checks.',
      'Modular React editor component pairs Markdown input with synchronized preview rendering.',
    ],
    walkthrough: {
      overview:
        'DevHash focuses on the complete content lifecycle—from drafting technical notes in Markdown to tagging and publishing articles via a clean MERN backend.',
      dataFlow: [
        'Authenticated authors compose posts in a split Markdown editor and preview interface.',
        'Posts can be saved as drafts or transitioned to published state through validated REST endpoints.',
        'MongoDB stores structured article documents, tags, and ownership references for fast retrieval.',
      ],
      engineeringFocus:
        'Predictable REST API design, clean MongoDB schema modeling for drafts/tags, and responsive authoring ergonomics.',
    },
    githubUrl: env.VITE_PROJECT_DEVHASH_REPO || '',
    liveUrl: env.VITE_PROJECT_DEVHASH_DEMO || 'https://devhash-frontend.onrender.com/',
    docsUrl: '',
  },
];
