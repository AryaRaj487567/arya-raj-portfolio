const env = import.meta.env;

export const achievements = [
  {
    id: 'lc-rating-1906',
    category: 'Competitive Programming',
    title: '1906 LeetCode Rating & Top 10.29% Contest Finish',
    metric: 'Rank 587 · 1906',
    description:
      'Reached a 1906 rating on LeetCode and secured overall Rank 587 (Top 10.29%) in LeetCode Biweekly Contest 189.',
  },
  {
    id: 'dsa-consistency',
    category: 'Problem Solving',
    title: '500+ DSA Problems Solved on LeetCode',
    metric: '500+ Solved',
    description:
      'Solved 500+ Data Structures & Algorithms problems on LeetCode in C++, alongside additional problems on Codeforces (1174 rating) and CodeChef.',
  },
  {
    id: 'academic-merit',
    category: 'Academics',
    title: '8.34/10 CGPA at BIT Mesra · 93% Class XII',
    metric: '8.34 CGPA',
    description:
      'Strong academic performance in Integrated M.Sc. Mathematics & Computing at BIT Mesra following 93% in Class XII at DPS Bokaro Steel City.',
  },
  {
    id: 'internship-delivery',
    category: 'Industry & Product Delivery',
    title: 'Shipped Production AI, SaaS & Forecasting Platforms',
    metric: '2 Internships',
    description:
      'Delivered multi-tenant MedCore HMS (Internmo), SKU-level Project FORESIGHT (Zidio Development), VertexLearn AI RAG LMS, and Enterprise MERN E-Commerce.',
  },
];

export const certifications = [
  {
    id: 'coursera-sml',
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI & Stanford University (Coursera)',
    date: 'Jun 2024',
    url:
      env.VITE_CERT_SML_URL ||
      'https://www.coursera.org/account/accomplishments/verify/DWK7CXR8HSRU',
  },
  {
    id: 'coursera-ala',
    title: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI & Stanford University (Coursera)',
    date: 'Oct 2024',
    url:
      env.VITE_CERT_ALA_URL ||
      'https://www.coursera.org/account/accomplishments/verify/OEU8N1E7LBBJ',
  },
];
