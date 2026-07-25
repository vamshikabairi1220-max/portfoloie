export const personalInfo = {
  name: "Bairi Vamshika",
  role: "AI & Data Science Developer",
  tagline:
    "Building intelligent systems with deep learning and data-driven solutions — passionate about AI, computer vision, and making tech accessible.",
  email: "vamshikabairi1220@gmail.com",
  phone: "+91 9515356118",
  github: "https://github.com/vamshikabairi1220-max",
  linkedin: "https://www.linkedin.com/in/vamshika-bairi-709b30295",
  twitter: "https://twitter.com",
  bio: "I'm an enthusiastic and dedicated B.Tech student specialising in Artificial Intelligence & Data Science at Vidya Jyothi Institute of Technology (2023–2026, CGPA: 7.83). I have a strong foundation in data analysis, programming, and system design. I'm eager to apply academic knowledge in practical environments, collaborate with teams, and contribute to impactful projects.",
  education: {
    institution: "Vidya Jyothi Institute of Technology",
    degree: "B.Tech in Artificial Intelligence & Data Science",
    period: "2023 – 2026",
    cgpa: "7.83",
  },
};

export const skills = [
  { name: "Python", category: "Language" },
  { name: "C++", category: "Language" },
  { name: "Java (OOP)", category: "Language" },
  { name: "MySQL", category: "Database" },
  { name: "Power BI", category: "Analytics" },
  { name: "Data Structures", category: "Core CS" },
  { name: "Deep Learning", category: "AI/ML" },
  { name: "Computer Vision", category: "AI/ML" },
  { name: "DBMS", category: "Database" },
  { name: "Computer Networking", category: "Core CS" },
  { name: "Data Analytics", category: "Analytics" },
  { name: "Git", category: "Tools" },
];

export const certifications = [
  "Cisco Certification in C",
  "Cisco Certification in Python",
  "Cisco Certification in Data Analytics",
  "Scaler — DBMS, DSA, Computer Networking & Power BI",
];

export type Project = {
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  gradient: string;
};

export const projects: Project[] = [
  {
    title: "Image Steganography with CNN-Based Encoder–Decoder Model",
    description:
      "A deep learning model that securely hides secret images or information inside another image and accurately recovers it without any noticeable visual changes.",
    longDescription:
      "Leveraged a Convolutional Neural Network Encoder–Decoder architecture to embed and extract hidden data from carrier images. The model minimises visual artefacts while maximising payload capacity, demonstrating advanced skills in deep learning and computer vision.",
    techStack: ["Python", "TensorFlow", "CNN", "OpenCV", "NumPy", "Matplotlib"],
    liveUrl: "#",
    githubUrl: "https://github.com/vamshikabairi1220-max",
    gradient: "from-violet-600 to-cyan-500",
  },
  {
    title: "Web-Based Facial Authentication for Login",
    description:
      "A secure, passwordless authentication system using AI-based facial recognition with liveness detection and encrypted biometric data for fast, accurate, and spoof-resistant user login.",
    longDescription:
      "Built a full-stack biometric authentication system integrating real-time face detection, liveness checks to prevent spoofing, and encrypted storage of facial embeddings. Ensures high-security standards while providing seamless user experience.",
    techStack: ["Python", "OpenCV", "Face Recognition", "Flask", "MySQL", "JavaScript"],
    liveUrl: "#",
    githubUrl: "https://github.com/vamshikabairi1220-max",
    gradient: "from-cyan-500 to-emerald-500",
  },
  {
    title: "Data Analytics Dashboard",
    description:
      "An interactive business intelligence dashboard visualising key metrics, trends, and KPIs to support data-driven decision making.",
    longDescription:
      "Designed and built an end-to-end Power BI dashboard combining multiple data sources, custom DAX measures, and rich interactive visuals to surface actionable insights for business stakeholders.",
    techStack: ["Power BI", "MySQL", "DAX", "Python", "Pandas"],
    liveUrl: "#",
    githubUrl: "https://github.com/vamshikabairi1220-max",
    gradient: "from-amber-500 to-rose-500",
  },
];
