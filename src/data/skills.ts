export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming",
    skills: ["Python", "SQL", "C++", "HTML", "CSS", "JavaScript"]
  },
  {
    category: "Data Science",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Data Cleaning", "Exploratory Data Analysis", "Data Visualization"]
  },
  {
    category: "Machine Learning",
    skills: ["Scikit-learn", "Classification", "Regression", "Model Evaluation", "Predictive Modeling", "NLP", "Spam Detection", "Risk Prediction"]
  },
  {
    category: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Google Cloud", "AWS", "Databricks", "IBM SkillsBuild", "Streamlit"]
  },
  {
    category: "Special Focus",
    skills: ["AI/ML", "Data Analytics", "Space-Tech", "NLP Security", "ML Dashboards", "Real-world Projects"]
  }
];
