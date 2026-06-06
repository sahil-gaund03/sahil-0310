export interface Certification {
  title: string;
  issuer: string;
  category: 'IBM Verified' | 'AI/ML' | 'Data Analytics' | 'Cloud' | 'Programming';
  verificationUrl?: string;
  date?: string;
}

export const certifications: Certification[] = [
  // IBM Verified Credentials (Credly Badges)
  {
    title: "Python for Data Science",
    issuer: "IBM",
    category: "IBM Verified",
    date: "Feb 12, 2026",
    verificationUrl: "https://www.credly.com/badges/926906f8-f953-466f-86f2-3c639f51bb1b"
  },
  {
    title: "Data Analysis Using Python",
    issuer: "IBM",
    category: "IBM Verified",
    date: "Feb 13, 2026",
    verificationUrl: "https://www.credly.com/badges/891ecb55-9a90-45b3-a4ba-329fc818c001"
  },
  {
    title: "Applied Data Science with Python - Level 2",
    issuer: "IBM",
    category: "IBM Verified",
    date: "Feb 19, 2026",
    verificationUrl: "https://www.credly.com/badges/e9822d00-e4ba-4175-a153-6e9302fe11af"
  },
  {
    title: "Data Visualization Using Python",
    issuer: "IBM",
    category: "IBM Verified",
    date: "Feb 19, 2026",
    verificationUrl: "https://www.credly.com/badges/e3203746-14b4-4947-9f22-9d637d9a38a2"
  },
  {
    title: "Machine Learning with Python - Level 1",
    issuer: "IBM",
    category: "IBM Verified",
    date: "Feb 23, 2026",
    verificationUrl: "https://www.credly.com/badges/7df2f429-05f7-4a86-abbf-540523441173"
  },

  // AI & Machine Learning
  {
    title: "AI And Machine Learning Full Course",
    issuer: "IBM Skills Build & Simplilearn",
    category: "AI/ML"
  },
  {
    title: "Machine Learning with Python",
    issuer: "Cognitive Class (Provided by IBM)",
    category: "AI/ML"
  },
  {
    title: "Machine Learning Using Python",
    issuer: "Simplilearn",
    category: "AI/ML"
  },
  {
    title: "Introduction to Large Language Models",
    issuer: "IBM Skills Build",
    category: "AI/ML"
  },
  {
    title: "Introduction to Prompt Engineering with GitHub Copilot",
    issuer: "Simplilearn (Powered by Microsoft)",
    category: "AI/ML"
  },
  {
    title: "AI for Beginners",
    issuer: "HP Foundation (HP LIFE)",
    category: "AI/ML"
  },
  {
    title: "YUVA AI for All",
    issuer: "Simplilearn & INDIAI",
    category: "AI/ML"
  },
  {
    title: "Get Started with Databricks for Machine Learning",
    issuer: "Simplilearn & Databricks",
    category: "AI/ML"
  },

  // Data Analytics
  {
    title: "Applied Data Science with Python",
    issuer: "Cognitive Class (Powered by IBM Skills Network)",
    category: "Data Analytics"
  },
  {
    title: "Data Analysis with Python",
    issuer: "Cognitive Class (Provided by IBM)",
    category: "Data Analytics"
  },
  {
    title: "Data Visualization with Python",
    issuer: "Cognitive Class (Provided by IBM)",
    category: "Data Analytics"
  },
  {
    title: "Python Data Analysis",
    issuer: "LinkedIn Learning",
    category: "Data Analytics"
  },
  {
    title: "Google Analytics Certification",
    issuer: "Google Analytics",
    category: "Data Analytics"
  },

  // Cloud / Space
  {
    title: "AWS Foundations: Machine Learning Basics",
    issuer: "Simplilearn & AWS",
    category: "Cloud"
  },
  {
    title: "Fundamentals of Machine Learning and Artificial Intelligence",
    issuer: "AWS Training & Certification",
    category: "Cloud"
  },
  {
    title: "Innovating with Google Cloud AI",
    issuer: "Simplilearn (Powered by Google Cloud)",
    category: "Cloud"
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Simplilearn (Powered by Google Cloud)",
    category: "Cloud"
  },
  {
    title: "Introduction to Large Language Models",
    issuer: "Simplilearn (Powered by Google Cloud)",
    category: "Cloud"
  },
  {
    title: "Create Image Captioning Models",
    issuer: "Simplilearn (Powered by Google Cloud)",
    category: "Cloud"
  },

  // Programming
  {
    title: "Python 101 for Data Science",
    issuer: "Cognitive Class (Provided by IBM)",
    category: "Programming"
  },
  {
    title: "Practicing Test Driven Development with Python",
    issuer: "Cognitive Class (Provided by BDU)",
    category: "Programming"
  },
  {
    title: "Learning C++",
    issuer: "LinkedIn Learning",
    category: "Programming"
  }
];
