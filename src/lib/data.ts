export const profile = {
  name: "Mohamed Farouk Ayadi",
  short: "Farouk",
  role: "Java Full Stack Developer",
  badge: "CKAD certified",
  location: "Sfax, Tunisia",
  availability: "Open to relocation or remote work in the EU",
  availabilityInline: "open to relocation or remote work in the EU",
  email: "ayadimohamedfarouk@gmail.com",
  linkedin: "https://www.linkedin.com/in/farouk9",
  github: "https://github.com/Farouk615",
  languages: ["English (fluent)", "French (fluent)"],
  intro:
    "I build cloud-native products end to end, from Spring Boot microservices and Kubernetes clusters to Angular, React and Flutter interfaces. For 4+ years I've shipped software that runs in production for healthcare, HR and e-learning teams.",
};

export type Accent = "coral" | "mint" | "lavender" | "butter" | "sky";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  company: string;
  period: string;
  domain: string;
  accent: Accent;
  summary: string;
  metrics: { value: string; label: string }[];
  highlights: string[];
  stack: string[];
  screenshot?: { src: string; width: number; height: number; alt: string };
};

export const projects: Project[] = [
  {
    slug: "smart-courses",
    name: "Smart Courses",
    tagline: "A learning management system on the Atlassian Confluence Marketplace",
    company: "Creativas",
    period: "2024 – now",
    domain: "E-learning",
    accent: "coral",
    summary:
      "Smart Courses lets organizations create, deliver and evaluate training programs directly inside Confluence. I develop and maintain features across the React front end and the Spring Boot back end.",
    metrics: [
      { value: "9s → 2s", label: "response time of the heaviest API endpoints" },
      { value: "+10%", label: "marketplace downloads within three months" },
      { value: "32", label: "user roles in the reporting access model" },
    ],
    highlights: [
      "Cut the response time of the heaviest endpoints from 9–10 seconds to about 2 seconds by reworking queries and algorithms.",
      "Shipped advanced features that grew marketplace downloads by 10% in three months.",
      "Designed a reporting module with role-based access across 32 user roles, so sensitive training data stays protected.",
      "Built recurring courses with weekly, monthly or yearly schedules and reminder notifications.",
      "Use AI-assisted tools such as Claude and Copilot daily for code review, debugging and boilerplate.",
    ],
    stack: ["React", "Spring Boot", "JPA", "Atlassian Confluence", "Docker", "Jenkins"],
  },
  {
    slug: "knowrisk",
    name: "Knowrisk",
    tagline: "A mobile health app for epilepsy monitoring and seizure prediction",
    company: "Clarrio.ai",
    period: "2023 – 2024",
    domain: "Healthcare",
    accent: "mint",
    summary:
      "Knowrisk helps people living with epilepsy and their caregivers with real-time seizure alerts, trigger tracking and care plans. I led the mobile development in a team of six building medical IoT software.",
    metrics: [
      { value: "Near real time", label: "tracking of heart rate, skin conductivity and steps" },
      { value: "6", label: "engineers on the medical IoT team" },
    ],
    highlights: [
      "Built near real-time tracking of key health metrics streamed from wearable devices.",
      "Integrated prediction models that analyze collected data to flag possible seizures.",
      "Designed Spring Boot microservices on Kubernetes with Spring Cloud Config and Eureka.",
      "Connected services through Apache Kafka for real-time data exchange.",
      "Set up Jenkins CI/CD pipelines across every stage.",
    ],
    stack: ["Flutter", "Spring Boot", "Kubernetes", "Apache Kafka", "PostgreSQL", "Spring Security", "Jenkins"],
  },
  {
    slug: "hospital-analytics",
    name: "Hospital analytics platform",
    tagline: "Predictive monitoring of chronic neurological conditions for hospitals",
    company: "Clarrio.ai",
    period: "2023 – 2024",
    domain: "Healthcare",
    accent: "sky",
    summary:
      "A B2B platform that lets hospitals monitor patients with epilepsy and migraines in real time, using data from wearables and predictive analytics.",
    metrics: [
      { value: "Real time", label: "patient status for care teams" },
      { value: "Multi-pod", label: "highly available Kubernetes data layer" },
    ],
    highlights: [
      "Helped build and launch the platform used by hospitals and care providers.",
      "Turned analytics into actionable insights so clinicians can intervene earlier.",
      "Deployed the back end and databases on Kubernetes across multiple pods for high availability and fault tolerance.",
    ],
    stack: ["Angular", "Spring Boot", "Kubernetes", "MySQL", "Spring Security", "Docker", "JUnit"],
  },
  {
    slug: "hays-hr",
    name: "Hays France HR platform",
    tagline: "Recruitment and HR process management at scale",
    company: "Spark-IT",
    period: "2022 – 2023",
    domain: "HR",
    accent: "lavender",
    summary:
      "A microservice platform that streamlines recruitment and HR processes for Hays France. I worked on the Spring Boot back end and its data model.",
    metrics: [
      { value: "+20%", label: "operational efficiency from real-time notifications" },
      { value: "3", label: "permission tiers: HR managers, employees, admins" },
    ],
    highlights: [
      "Built the module that manages employee entry and exit workflows and attendance tracking.",
      "Designed a high-volume data model with Spring Data JPA and MySQL.",
      "Added real-time notifications through Apache Kafka plus audit logging, improving efficiency by 20%.",
      "Implemented fine-grained role-based access control with Spring Security.",
    ],
    stack: ["Angular", "Spring Boot", "MySQL", "Spring Security", "Apache Kafka"],
  },
  {
    slug: "stark-erp",
    name: "Stark ERP",
    tagline: "Purchasing, inventory, sales and HR in one system",
    company: "Spark-IT",
    period: "2022 – 2023",
    domain: "ERP",
    accent: "butter",
    summary:
      "An enterprise resource planning system covering purchasing, inventory, sales and human resources. I designed and built its four core modules.",
    metrics: [
      { value: "-60%", label: "report generation time" },
      { value: "-30%", label: "page load time" },
      { value: "2 days → hours", label: "production release cycle" },
    ],
    highlights: [
      "Designed and built four core modules covering more than 80% of business processes.",
      "Moved to a microservice architecture that made feature deployment faster and cheaper.",
      "Built the Angular front end and cut page load times by 30%.",
      "Optimized MySQL queries and schema, cutting report generation time by 60%.",
      "Helped set up CI/CD, shrinking release cycles from two days to a few hours.",
    ],
    stack: ["Angular", "Spring Boot", "MySQL", "Apache Kafka", "CI/CD"],
  },
  {
    slug: "football-career-quiz",
    name: "Football Career Quiz",
    tagline: "A real-time multiplayer quiz: guess the footballer from his career path",
    company: "Personal",
    period: "2026",
    domain: "Mobile game",
    accent: "butter",
    summary:
      "A party game for friends. Two to eight players join a room with a short code, then the app reveals a mystery footballer's clubs one at a time, oldest first. The first player to type the right name wins the round, and harder players are worth more points.",
    metrics: [
      { value: "Real-time", label: "multiplayer for 2–8 friends per room" },
      { value: "116", label: "curated footballers tagged by difficulty" },
      { value: "20s", label: "between each club clue" },
    ],
    highlights: [
      "Built real-time rooms with Socket.IO: lobby, ready checks, a clue every 20 seconds, and a scoreboard at the end.",
      "Kept it fair with server-side answer checks and timestamps, so the first correct answer really wins, and the name never reaches phones before the reveal.",
      "Made answers forgiving: capitals and accents don't matter, a unique surname is enough, and nicknames and small typos are accepted.",
      "Handled real-life mobile networks with reconnection mid-game, plus a new host if the host leaves.",
      "Shared TypeScript types between the React Native app and the Node.js server, with zod validating every input.",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "Socket.IO", "PostgreSQL", "zod", "Docker"],
    screenshot: {
      src: "/projects/football-career-quiz.png",
      width: 381,
      height: 842,
      alt: "Football Career Quiz home screen, where you enter a nickname, create a room or join one with a code",
    },
  },
];

export const experience = [
  { company: "Creativas", role: "Java Full Stack Developer", place: "Sfax, Tunisia", period: "Sep 2024 – now", projects: ["smart-courses"] },
  { company: "Clarrio.ai", role: "Java Full Stack Developer", place: "Lisbon, Portugal (remote)", period: "Jul 2023 – Jul 2024", projects: ["knowrisk", "hospital-analytics"] },
  { company: "Spark-IT", role: "Full Stack Developer", place: "Sfax, Tunisia", period: "Jan 2022 – Mar 2023", projects: ["hays-hr", "stark-erp"] },
];

export const skills: { pool: string; accent: Accent; items: string[] }[] = [
  { pool: "Backend", accent: "coral", items: ["Spring Boot", "Spring Security", "Spring Data JPA", "Microservices", "REST APIs", "JUnit", "Node.js"] },
  { pool: "DevOps & cloud", accent: "mint", items: ["Kubernetes", "Docker", "Jenkins", "CI/CD", "AWS", "Apache Kafka"] },
  { pool: "Frontend", accent: "lavender", items: ["Angular", "React", "TypeScript", "JavaScript", "Vue", "Sass"] },
  { pool: "Data", accent: "sky", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { pool: "Mobile", accent: "butter", items: ["Flutter", "Dart"] },
  { pool: "Workflow", accent: "coral", items: ["Jira", "Confluence", "Claude", "GitHub Copilot", "AI-assisted review"] },
];

export const certificates = [
  "Certified Kubernetes Application Developer (CKAD)",
  "Jenkins (KodeKloud)",
  "Docker (KodeKloud)",
  "Linux Basics (KodeKloud)",
];

export const education = [
  { school: "ENETCOM, National School of Electronics and Communications", degree: "Master's degree, IT Software Engineering", period: "2019 – 2022" },
  { school: "IPEIS, Preparatory Institute for Engineering Studies", degree: "Engineering preparatory studies", period: "Before 2019" },
];

/** Each employer is a metro line. */
export const lines = {
  "Spark-IT": { id: "S", color: "#7b61ff", soft: "#ece8ff", years: "2022 – 2023" },
  "Clarrio.ai": { id: "C", color: "#13a39a", soft: "#dcf3f1", years: "2023 – 2024" },
  "Creativas": { id: "K", color: "#f0604d", soft: "#fde4df", years: "2024 – now" },
  "Personal": { id: "P", color: "#e0a91f", soft: "#fdf1d3", years: "Side projects" },
} as const;
export type LineName = keyof typeof lines;
export const lineOf = (p: Project) => lines[p.company as LineName];
