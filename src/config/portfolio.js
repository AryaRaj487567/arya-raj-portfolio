/**
 * Central portfolio configuration.
 * Verified contact info from resumes is populated; external URLs not present
 * in plain text can be configured via environment variables or edited directly here.
 */

const env = import.meta.env;

export const portfolioConfig = {
  personal: {
    name: 'Arya Raj',
    initials: 'AR',
    headline: 'Building Intelligent Products. Solving Real-World Problems.',
    subheadline:
      'Full Stack & Data Science Developer | MERN & Next.js | FastAPI, RAG & ML | C++ & DSA',
    location: 'Ranchi, India',
    degree: 'Integrated M.Sc. in Mathematics and Computing',
    university: 'Birla Institute of Technology (BIT), Mesra, Ranchi',
    duration: 'Nov 2022 – Present (2022–2027)',
    graduationYear: '2027',
    cgpa: '8.34/10',
    introParagraphs: [
      'I am an Integrated M.Sc. Mathematics and Computing student at BIT Mesra (CGPA 8.34/10) with hands-on internship experience across Full Stack Engineering and Data Science & Analytics.',
      'I build end-to-end web products using React, Next.js, TypeScript, Node.js, Express.js, and MongoDB—shipping multi-tenant SaaS systems, role-based payment workflows, and containerized CI/CD deployments.',
      'On the Data Science & AI side, I develop reproducible pandas/scikit-learn forecasting pipelines, FastAPI microservices, and RAG-powered AI assistants backed by FAISS vector indexing and Gemini API.',
      'Alongside engineering, I consistently practice Data Structures and Algorithms in C++ (500+ LeetCode problems solved, rating 1906, Biweekly Contest 189 Rank 587).',
    ],
  },

  availability: {
    // Do not claim availability unless explicitly configured via VITE_AVAILABILITY_ENABLED=true
    configured: env.VITE_AVAILABILITY_ENABLED === 'true',
    configuredLabel:
      env.VITE_AVAILABILITY_LABEL || 'Open to Software Engineering & Data Science Roles',
    neutralLabel: "BIT Mesra '27 · M.Sc. Mathematics & Computing",
  },

  links: {
    github: 'https://github.com/AryaRaj487567',
    linkedin: env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/arya-raj-433389264',
    leetcode: env.VITE_LEETCODE_URL || 'https://leetcode.com/u/Arya_2651/',
    codeforces: env.VITE_CODEFORCES_URL || 'https://codeforces.com/profile/Vincy_cat',
    codechef: env.VITE_CODECHEF_URL || 'https://www.codechef.com/users/arya_2651',
    email: env.VITE_CONTACT_EMAIL || 'aryaraj487567@gmail.com',
    phone: env.VITE_CONTACT_PHONE || '+91 7782800920',
  },

  codingHandles: {
    // Optional: set VITE_CODEFORCES_HANDLE to override default handle for live Codeforces API refresh
    codeforces: env.VITE_CODEFORCES_HANDLE || 'Vincy_cat',
  },

  resume: {
    isAvailable: env.VITE_RESUME_AVAILABLE === 'true',
    url: env.VITE_RESUME_URL || '/resume.pdf',
    lastUpdated: env.VITE_RESUME_UPDATED || 'Pending Upload',
  },

  contact: {
    endpoint: env.VITE_CONTACT_ENDPOINT || '',
  },
};
