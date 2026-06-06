export interface Achievement {
  id: string;
  title: string;
  category: 'Certification' | 'Internship' | 'Project' | 'Academic';
  description: string;
  date: string;
  icon: string;
}

export const achievements: Achievement[] = [
  {
    id: "1",
    title: "Deloitte Data Analytics Simulation",
    category: "Internship",
    description: "Completed virtual job simulation at Deloitte, performing practical tasks in Data Analysis and Forensic Technology.",
    date: "April 2026",
    icon: "briefcase"
  },
  {
    id: "2",
    title: "TATA GenAI Data Analytics Simulation",
    category: "Internship",
    description: "Completed GenAI Powered Data Analytics simulation at TATA, completing tasks in exploratory data analysis, AI delinquency predictions, and data storytelling.",
    date: "March 2026",
    icon: "briefcase"
  },
  {
    id: "3",
    title: "IBM ML Certificate Level 1",
    category: "Certification",
    description: "Earned IBM certification in Machine Learning with Python - Level 1, verifying skills in predictive modeling, classification, and regression algorithms.",
    date: "Feb 23, 2026",
    icon: "award"
  },
  {
    id: "4",
    title: "IBM Applied Data Science Level 2",
    category: "Certification",
    description: "Earned Applied Data Science with Python - Level 2 certification from IBM, certifying advanced capabilities in data cleaning, analytics, and library usage.",
    date: "Feb 19, 2026",
    icon: "award"
  },
  {
    id: "5",
    title: "Commonwealth Bank SE Simulation",
    category: "Internship",
    description: "Completed Introduction to Software Engineering Job Simulation at Commonwealth Bank, building websites, analyzing cybersecurity, and writing hosting proposals.",
    date: "Feb 14, 2026",
    icon: "briefcase"
  },
  {
    id: "6",
    title: "First IBM Badges Earned",
    category: "Certification",
    description: "Earned verified professional certificates in Python for Data Science and Data Analysis Using Python from IBM Network.",
    date: "Feb 12-13, 2026",
    icon: "award"
  },
  {
    id: "7",
    title: "AstroVision Launch",
    category: "Project",
    description: "Developed and published AstroVision, combining space telemetry from NASA APIs, conversational AI assistants, and interactive 3D elements.",
    date: "Feb 2026",
    icon: "globe"
  },
  {
    id: "8",
    title: "B.Sc. IT Academic Pursuit",
    category: "Academic",
    description: "Enrolled in B.Sc. Information Technology, focusing studies on software engineering, database management, and computer science foundations.",
    date: "Ongoing",
    icon: "book-open"
  }
];
