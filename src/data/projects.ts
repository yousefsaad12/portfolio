import fantasyedgeImg from "../assets/fantsyai.webp";
import ecommercImg from "../assets/ecommerc.webp";
import finflexImg from "../assets/finflex.webp";
import medicalrecordsImg from "../assets/medical.webp";
import warlandImg from "../assets/warland.webp";
import lnqoImg from "../assets/lnqo.webp";

export interface Project {
  title: string;
  description: string;
  href: string;
  image: string;
  tags: string[];
}

export const projects: Project[] = [

  {
  title: "WarLand",
  description:
    "A server-authoritative real-time multiplayer lane-battle game built with NestJS, TypeScript, Socket.IO, Redis, and PostgreSQL. Implemented rating-based matchmaking using Redis sorted sets and atomic Lua scripts, JWT-authenticated gameplay gateways, and a deterministic game engine with server-side validation. Sustained 10 ticks/sec with 9 ms p50 and 17 ms p95 tick drift at 250 simulated bots. Load-tested up to 1,000 bots, achieving 797 matches/min with 72K deployments and 0% errors, while identifying the single-event-loop timer bottleneck. Includes automated testing and GitHub Actions CI/CD deployment to Azure App Service.",
  tags: [
    "NestJS",
    "TypeScript",
    "Socket.IO",
    "Redis",
    "PostgreSQL",
    "Prisma",
    "React",
  ],
  image: warlandImg,
  href: "https://github.com/yousefsaad12/WarLand",
},
  {
  title: "lnqo",
  description:
    "A developer-first URL shortening and click analytics platform built with Express.js, MongoDB, Redis, BullMQ, and Next.js. Developed a Redis-backed URL redirection service with MongoDB fallback, sustaining 2,770 req/s with 0% errors across 166K requests at 500 concurrent connections. Implemented asynchronous click analytics processing, multi-tenant ownership-based access control, Google OAuth 2.0, HTTP-only JWT cookies, and SHA-256 hashed API keys. Includes a Next.js analytics dashboard with KPI overviews, click timelines, link comparisons, and API key management. Designed with Free and Pro subscription quotas.",
  tags: [
    "Node.js",
    "Express.js",
    "Next.js",
    "MongoDB",
    "Redis",
    "BullMQ",
  ],
  image: lnqoImg,
  href: "https://lnqo.vercel.app",
},
  {
    title: "FantasyEdge AI",
    description:
      "AI-powered fantasy football platform combining real-time data processing with predictive analytics. Engineered a .NET 8 API that processes and synchronizes 680+ row insertions and 2,640+ row updates per gameweek. Secured the platform with JWT-based authentication and Identity Framework for role management. Optimized performance through Redis caching, reducing database queries by 28%. Developed a RandomForest Regressor model achieving 97% accuracy in predicting player performance using ensemble learning and feature engineering on historical data.",
    href: "https://fantasy-edge-ai.vercel.app/",
    image: fantasyedgeImg,
    tags: [
      ".NET 8",
      "Python",
      "SQL",
      "React",
      "C#",
      "Entity Framework Core",
      "RESTful API",
      "JWT",
      "RandomForest",
    ],
  },
  {
    title: "E-Commerce API",
    description:
      "Full-featured e-commerce backend with secure payment processing and optimized data management. Led end-to-end API development implementing advanced pagination, sorting, and filtering that improved response times by 18%. Integrated Stripe payment gateway for secure transaction processing and PCI compliance. Built robust authentication system using JWT and Identity Framework for session management. Implemented Redis caching strategy that reduced load times by 25% and boosted API responsiveness by 30%, significantly improving user experience under high traffic.",
    href: "https://github.com/yousefsaad12/Ecommerce",
    image: ecommercImg,
    tags: [
      ".NET",
      "SQL",
      "Redis",
      "Stripe",
      "Entity Framework",
      "JWT",
      "Identity Framework",
      "RESTful API",
      "C#",
    ],
  },
  {
    title: "FinFlex API",
    description:
      "Comprehensive stock portfolio management system with real-time data and social features. Architected a RESTful API using ASP.NET Core 7.0 featuring 15+ secure endpoints with JWT authentication for scalable stock, portfolio, and comment operations. Built a community-driven comment system with full CRUD functionality powered by Entity Framework Core and SQL Server, enabling investors to share insights. Delivered complete Swagger documentation covering 100% of endpoints and implemented advanced filtering and pagination to optimize data retrieval and accelerate client integration.",
    href: "https://github.com/yousefsaad12/FinFlex-Api",
    image: finflexImg,
    tags: [
      ".NET",
      "SQL",
      "RESTful",
      "ASP.NET Core",
      "JWT",
      "Entity Framework Core",
      "SQL Server",
      "Swagger",
      "C#",
    ],
  },

  {
    title: "Medical Records Management System",

    description:
      "Solves critical healthcare data fragmentation and medical error risks by providing a centralized SQL Server database that eliminates paper-based inefficiencies and reduces medication errors through real-time prescription tracking. Features automated appointment scheduling, comprehensive billing integration, and multi-department coordination with robust stored procedures and validation constraints—enabling healthcare facilities to deliver faster, safer, and more cost-effective patient care.",

    href: "https://github.com/yousefsaad12/Medical-Records-Management-System-",

    image: medicalrecordsImg,

    tags: [
      "SQL Server",
      "T-SQL",
      "Stored Procedures",
      "Database Design",
      "Entity-Relationship Modeling",
      "Data Normalization",
      "Foreign Key Constraints",
      "Database Views",
      "CRUD Operations",
      "Healthcare Database",
      "Query Optimization",
      "Transaction Management",
    ],
  },
];
