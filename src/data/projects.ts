export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'AI/ML' | 'Data Analytics' | 'Space-Tech' | 'NLP/Security' | 'Finance' | 'Healthcare' | 'Web/SaaS';
  tags: string[];
  githubUrl: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "AstroVision ExoLab AI",
    description: "A full-stack astronomy platform combining NASA APIs, habitability scoring engines, conversational AI assistants, and interactive 3D visualizations to explore space datasets.",
    category: "Space-Tech",
    tags: ["NASA APIs", "AI Assistant", "3D Visualization", "Space-Tech"],
    githubUrl: "https://github.com/sahil-gaund03/AstroVision",
    featured: true
  },
  {
    id: "2",
    title: "NASA Space Dashboard",
    description: "An interactive data visualization dashboard leveraging NASA APIs to display space exploration metrics and celestial data.",
    category: "Space-Tech",
    tags: ["NASA API", "Dashboard", "Space", "Data Visualization"],
    githubUrl: "https://github.com/sahil-gaund03/nasa-space-dashboard",
    featured: true
  },
  {
    id: "3",
    title: "Bank Customer Churn Prediction",
    description: "A machine learning project focused on behavioral customer churn prediction in banking, featuring data visualization and predictive modeling.",
    category: "AI/ML",
    tags: ["Python", "Machine Learning", "Banking", "Churn Prediction"],
    githubUrl: "https://github.com/sahil-gaund03/bank-customer-churn-prediction",
    featured: true
  },
  {
    id: "4",
    title: "Smart Loan Risk System",
    description: "A machine learning system designed to evaluate financial data and predict the risk of loan defaults.",
    category: "Finance",
    tags: ["ML", "Finance", "Risk Prediction", "Python"],
    githubUrl: "https://github.com/sahil-gaund03/smart-loan-risk-system",
    featured: true
  },
  {
    id: "5",
    title: "AI Spam Detection System",
    description: "A Natural Language Processing model built to classify messages or emails as spam or ham.",
    category: "NLP/Security",
    tags: ["NLP", "Spam Detection", "Classification", "Python"],
    githubUrl: "https://github.com/sahil-gaund03/AI-Spam-Detection-System",
    featured: true
  },
  {
    id: "6",
    title: "ScamShield",
    description: "A security-focused application or machine learning model designed to detect, filter, and protect users from fraudulent activities and scams.",
    category: "NLP/Security",
    tags: ["AI Security", "Scam Detection", "NLP", "Cybersecurity"],
    githubUrl: "https://github.com/sahil-gaund03/scamshield",
    featured: true
  },
  {
    id: "7",
    title: "HHS Unaccompanied Alien Children Program",
    description: "A data analysis and reporting project evaluating care transition efficiency and placement outcomes within the HHS Unaccompanied Children Program.",
    category: "Healthcare",
    tags: ["Data Analysis", "Healthcare", "Python", "Reporting"],
    githubUrl: "https://github.com/sahil-gaund03/HHS_Unaccompanied_Alien_Children_Program",
    featured: true
  },
  {
    id: "8",
    title: "Website Data Analysis Project",
    description: "A data analytics project focusing on web traffic, user engagement metrics, and behavioral patterns using SQL and Python.",
    category: "Data Analytics",
    tags: ["Analytics", "SQL", "Python", "Visualization"],
    githubUrl: "https://github.com/sahil-gaund03/Website-Data-Analysis-Project",
    featured: true
  },
  {
    id: "9",
    title: "Achievement",
    description: "A portfolio repository showcasing academic milestones, certifications, and hackathon participations.",
    category: "Web/SaaS",
    tags: ["Portfolio", "Academic", "Milestones", "Markdown"],
    githubUrl: "https://github.com/sahil-gaund03/achivement-",
    featured: false
  },
  {
    id: "10",
    title: "AI Data SaaS",
    description: "An artificial intelligence-driven Software as a Service application focusing on processing and delivering data analytics.",
    category: "Web/SaaS",
    tags: ["SaaS", "AI", "Analytics", "Data Processing"],
    githubUrl: "https://github.com/sahil-gaund03/ai-data-saas",
    featured: false
  },
  {
    id: "11",
    title: "HHS Children / Care Transition Analytics",
    description: "Technical analysis of the Care Transition Efficiency & Placement Outcome Analytics, focusing on the CBP to HHS placement pipeline.",
    category: "Healthcare",
    tags: ["Healthcare", "Analytics", "Placement Outcomes", "Python"],
    githubUrl: "https://github.com/sahil-gaund03/HHS-childern",
    featured: false
  },
  {
    id: "12",
    title: "ML Algorithm",
    description: "A collection of fundamental machine learning algorithms implemented from scratch, demonstrating core concepts in data science.",
    category: "AI/ML",
    tags: ["ML Algorithms", "From Scratch", "Data Science", "Python"],
    githubUrl: "https://github.com/sahil-gaund03/Ml_algorithm",
    featured: false
  },
  {
    id: "13",
    title: "Churn Prediction",
    description: "A generalized data science project focused on identifying factors that lead to customer attrition and building predictive models.",
    category: "AI/ML",
    tags: ["Predictive Models", "Churn Analysis", "Python", "Data Science"],
    githubUrl: "https://github.com/sahil-gaund03/churn-prediction",
    featured: false
  },
  {
    id: "14",
    title: "Fraud Detection",
    description: "An anomaly detection project using machine learning techniques to identify fraudulent transactions in financial datasets.",
    category: "Finance",
    tags: ["Anomaly Detection", "Fraud Prevention", "ML", "Python"],
    githubUrl: "https://github.com/sahil-gaund03/fraud-detection",
    featured: false
  },
  {
    id: "15",
    title: "Google Search Analysis",
    description: "An exploratory analysis project examining Google search trends, query volumes, and keyword popularity over time.",
    category: "Data Analytics",
    tags: ["Google Trends", "EDA", "Search Analytics", "Python"],
    githubUrl: "https://github.com/sahil-gaund03/Google-Search-Analysis",
    featured: false
  },
  {
    id: "16",
    title: "Diwali Sales Exploratory Data Analysis",
    description: "A comprehensive EDA project analyzing consumer purchasing behavior and sales trends during the Diwali festival season.",
    category: "Data Analytics",
    tags: ["Sales Analytics", "EDA", "Consumer Behavior", "Python"],
    githubUrl: "https://github.com/sahil-gaund03/Diwali-Sales-Exploratory-Data-Analysis",
    featured: false
  },
  {
    id: "17",
    title: "Exploratory Data Analysis",
    description: "A foundational repository containing Python scripts and notebooks for data cleaning, manipulation, and visualization.",
    category: "Data Analytics",
    tags: ["EDA", "Data Cleaning", "Visualization", "Python"],
    githubUrl: "https://github.com/sahil-gaund03/Exploratory-Data-Analysis",
    featured: false
  },
  {
    id: "18",
    title: "Netflix Data Analysis",
    description: "An exploratory data analysis on the Netflix catalog, uncovering trends in releases, genres, and ratings.",
    category: "Data Analytics",
    tags: ["Netflix Catalog", "EDA", "Trends", "Python"],
    githubUrl: "https://github.com/sahil-gaund03/Netflix-data-analysis",
    featured: false
  },
  {
    id: "19",
    title: "Python Analysis",
    description: "A collection of Python-based data analysis scripts using Pandas, NumPy, and Matplotlib to extract insights from raw data.",
    category: "Data Analytics",
    tags: ["Python Scripts", "Pandas", "NumPy", "Matplotlib"],
    githubUrl: "https://github.com/sahil-gaund03/Pyhton-Analysis",
    featured: false
  },
  {
    id: "20",
    title: "Cosmos",
    description: "A project exploring astronomical data, spatial concepts, or cosmic phenomena with possible data science integration.",
    category: "Space-Tech",
    tags: ["Space Data", "Astro Science", "Python", "Data Science"],
    githubUrl: "https://github.com/sahil-gaund03/cosmos",
    featured: false
  }
];
