export interface Internship {
  title: string;
  issuer: string;
  date: string;
  tasks: string[];
  verificationCode: string;
  verificationUrl: string;
}

export const internships: Internship[] = [
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    date: "April 1st, 2026",
    tasks: ["Data analysis", "Forensic technology"],
    verificationCode: "gmLmiDHsAz7taLzw4",
    verificationUrl: "https://theforage.com"
  },
  {
    title: "Introduction to Software Engineering Job Simulation",
    issuer: "Commonwealth Bank",
    date: "February 14th, 2026",
    tasks: ["Create a Website", "Financial Cybersecurity", "Stylize your Website", "Write a Web Hosting Proposal"],
    verificationCode: "Mdjovq9MWwk5XMZES",
    verificationUrl: "https://theforage.com"
  },
  {
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "TATA",
    date: "March 31st, 2026",
    tasks: ["Exploratory data analysis and risk profiling", "Predicting delinquency with AI", "Business report and data storytelling", "AI-driven collections strategy"],
    verificationCode: "ffqCX2xXj9Y27cdbv",
    verificationUrl: "https://theforage.com"
  }
];
