import type { TechnologyCategory, TechnologyItem } from "@/types/portfolio";

export const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  {
    id: "frontend",
    label: "Frontend Engineering",
    clusterCode: "01 // FRONTEND ENGINEERING",
    description:
      "Component architecture, App Router SSR, strict TypeScript contracts, and editorial dark UI systems.",
    accentHex: "#B5121B",
    items: [
      {
        id: "react",
        name: "React 19",
        categoryId: "frontend",
        iconPath: "/icons/toolkit/tech-react.svg",
        summary:
          "Interactive component trees, Suspense architecture, and strict TypeScript hooks.",
        levelLabel: "CORE",
      },
      {
        id: "nextjs",
        name: "Next.js",
        categoryId: "frontend",
        iconPath: "/icons/toolkit/tech-nextjs.svg",
        summary:
          "App Router SSR, Route Handlers, metadata pipelines, and production optimization.",
        levelLabel: "CORE",
      },
      {
        id: "typescript",
        name: "TypeScript",
        categoryId: "frontend",
        iconPath: "/icons/toolkit/tech-typescript.svg",
        summary:
          "Strict static typing and shared monorepo API contracts across client and server.",
        levelLabel: "CORE",
      },
      {
        id: "javascript",
        name: "JavaScript",
        categoryId: "frontend",
        iconPath: "/icons/toolkit/tech-javascript.svg",
        summary:
          "Browser runtime APIs, async orchestration, and DOM observer primitives.",
        levelLabel: "CORE",
      },
      {
        id: "tailwindcss",
        name: "Tailwind CSS",
        categoryId: "frontend",
        iconPath: "/icons/toolkit/tech-tailwindcss.svg",
        summary:
          "Design-token utility styling, CSS variables, and responsive grid choreography.",
        levelLabel: "CORE",
      },
      {
        id: "html5",
        name: "HTML5",
        categoryId: "frontend",
        iconPath: "/icons/toolkit/tech-html5.svg",
        summary:
          "Accessible semantic structure, ARIA landmark architecture, and clean markup.",
        levelLabel: "CORE",
      },
      {
        id: "lucide-react",
        name: "Lucide React",
        categoryId: "frontend",
        iconPath: "/icons/toolkit/tech-lucide-react.svg",
        summary:
          "Sharp monochrome iconography across tactical navigation and inspection panels.",
        levelLabel: "UI",
      },
      {
        id: "google-fonts",
        name: "Google Fonts",
        categoryId: "frontend",
        iconPath: "/icons/toolkit/tech-google-fonts.svg",
        summary:
          "Self-hosted Anton, Orbitron, Inter, and Space Mono loading via next/font.",
        levelLabel: "TYPE",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend Engineering",
    clusterCode: "02 // BACKEND ENGINEERING",
    description:
      "Hardened REST APIs, real-time sockets, security middleware, and deterministic test suites.",
    accentHex: "#E04435",
    items: [
      {
        id: "nodejs",
        name: "Node.js",
        categoryId: "backend",
        iconPath: "/icons/toolkit/tech-nodejs.svg",
        summary:
          "Event-driven API servers, queue workers, and TypeScript workspace tooling.",
        levelLabel: "CORE",
      },
      {
        id: "expressjs",
        name: "Express.js",
        categoryId: "backend",
        iconPath: "/icons/toolkit/tech-expressjs.svg",
        summary:
          "REST APIs hardened with Helmet, rate limits, CSRF checks, and Socket.IO.",
        levelLabel: "CORE",
      },
      {
        id: "fastapi",
        name: "FastAPI",
        categoryId: "backend",
        iconPath: "/icons/toolkit/tech-fastapi.svg",
        summary:
          "Typed Python APIs driving SENTRIX flow ingestion and ML classification.",
        levelLabel: "PYTHON",
      },
      {
        id: "clerk",
        name: "Clerk",
        categoryId: "backend",
        iconPath: "/icons/toolkit/tech-clerk.svg",
        summary:
          "Role-scoped authentication and webhook synchronization in CivicTrack.",
        levelLabel: "AUTH",
      },
      {
        id: "nodemon",
        name: "Nodemon",
        categoryId: "backend",
        iconPath: "/icons/toolkit/tech-nodemon.svg",
        summary:
          "Rapid hot-reload loops during Node.js backend service development.",
        levelLabel: "TOOLING",
      },
      {
        id: "ejs",
        name: "EJS",
        categoryId: "backend",
        iconPath: "/icons/toolkit/tech-ejs.svg",
        summary:
          "Server-side template rendering for streamlined Express applications.",
        levelLabel: "SSR",
      },
      {
        id: "jest",
        name: "Jest",
        categoryId: "backend",
        iconPath: "/icons/toolkit/tech-jest.svg",
        summary:
          "Deterministic unit and integration tests for TypeScript services.",
        levelLabel: "QA",
      },
    ],
  },
  {
    id: "ai-ml",
    label: "AI / Machine Learning",
    clusterCode: "03 // AI & MACHINE LEARNING",
    description:
      "Zero-upload browser vision pipelines, ensemble scoring, deep learning, and structured LLM workflows.",
    accentHex: "#B5121B",
    items: [
      {
        id: "python",
        name: "Python",
        categoryId: "ai-ml",
        iconPath: "/icons/toolkit/tech-python.svg",
        summary:
          "Model training pipelines, FastAPI endpoints, and comprehensive pytest suites.",
        levelLabel: "CORE",
      },
      {
        id: "mediapipe",
        name: "MediaPipe",
        categoryId: "ai-ml",
        iconPath: "/icons/toolkit/tech-mediapipe.svg",
        summary:
          "478-point facial landmarks in Haziri.AI and 33-joint pose tracking in GymGenie.",
        levelLabel: "VISION",
      },
      {
        id: "onnx-runtime",
        name: "ONNX Runtime",
        categoryId: "ai-ml",
        iconPath: "/icons/toolkit/tech-onnx-runtime.svg",
        summary:
          "In-browser SFace INT8 128D embedding inference executing via WebAssembly.",
        levelLabel: "EDGE AI",
      },
      {
        id: "tensorflow",
        name: "TensorFlow",
        categoryId: "ai-ml",
        iconPath: "/icons/toolkit/tech-tensorflow.svg",
        summary:
          "Fine-tuned EfficientNetV2B0 models quantized for TensorFlow.js execution.",
        levelLabel: "DEEP ML",
      },
      {
        id: "pytorch",
        name: "PyTorch",
        categoryId: "ai-ml",
        iconPath: "/icons/toolkit/tech-pytorch.svg",
        summary:
          "Neural experimentation, tensor modeling, and architecture prototyping.",
        levelLabel: "RESEARCH",
      },
      {
        id: "scikitlearn",
        name: "scikit-learn",
        categoryId: "ai-ml",
        iconPath: "/icons/toolkit/tech-scikitlearn.svg",
        summary:
          "Random Forest DDoS classification and 10-fold OOF attrition stacking ensembles.",
        levelLabel: "ENSEMBLES",
      },
      {
        id: "langchain",
        name: "LangChain",
        categoryId: "ai-ml",
        iconPath: "/icons/toolkit/tech-langchain.svg",
        summary:
          "Structured prompt orchestration and tool-assisted AI workflows.",
        levelLabel: "LLM",
      },
      {
        id: "numpy",
        name: "NumPy",
        categoryId: "ai-ml",
        iconPath: "/icons/toolkit/tech-numpy.svg",
        summary:
          "Vectorized feature calculation, cosine distance matrices, and baselines.",
        levelLabel: "COMPUTE",
      },
      {
        id: "pandas",
        name: "Pandas",
        categoryId: "ai-ml",
        iconPath: "/icons/toolkit/tech-pandas.svg",
        summary:
          "Dataset hygiene, MD5 deduplication, and tabular feature engineering.",
        levelLabel: "DATA",
      },
    ],
  },
  {
    id: "databases",
    label: "Database Systems",
    clusterCode: "04 // DATABASE SYSTEMS",
    description:
      "Relational ACID schemas, Row Level Security, geospatial indexing, Redis queues, and S3 storage.",
    accentHex: "#C5C5C9",
    items: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        categoryId: "databases",
        iconPath: "/icons/toolkit/tech-postgresql.svg",
        summary:
          "ACID relational schemas, RLS enforcement, and hourly metrics aggregation.",
        levelLabel: "SQL",
      },
      {
        id: "prisma",
        name: "Prisma",
        categoryId: "databases",
        iconPath: "/icons/toolkit/tech-prisma.svg",
        summary:
          "Typed schema migrations and atomic lease-locking queries in PulseWatch.",
        levelLabel: "ORM",
      },
      {
        id: "supabase",
        name: "Supabase",
        categoryId: "databases",
        iconPath: "/icons/toolkit/tech-supabase.svg",
        summary:
          "7-table RLS data isolation and passwordless FaceID RPC workflows.",
        levelLabel: "RLS",
      },
      {
        id: "mongodb",
        name: "MongoDB",
        categoryId: "databases",
        iconPath: "/icons/toolkit/tech-mongodb.svg",
        summary:
          "2dsphere geospatial indexing in CivicTrack and session records in GymGenie.",
        levelLabel: "NOSQL",
      },
      {
        id: "mongoose",
        name: "Mongoose",
        categoryId: "databases",
        iconPath: "/icons/toolkit/tech-mongoose.svg",
        summary:
          "Strict schema modeling and validation across Express REST APIs.",
        levelLabel: "ODM",
      },
      {
        id: "redis",
        name: "Redis",
        categoryId: "databases",
        iconPath: "/icons/toolkit/tech-redis.svg",
        summary:
          "BullMQ probe queues and distributed incident worker locks.",
        levelLabel: "CACHE",
      },
      {
        id: "aws-s3",
        name: "AWS S3",
        categoryId: "databases",
        iconPath: "/icons/toolkit/tech-aws-s3.svg",
        summary:
          "Pre-signed PUT/GET object storage for evidence images and user assets.",
        levelLabel: "STORAGE",
      },
    ],
  },
  {
    id: "cloud-devops",
    label: "Cloud & DevOps",
    clusterCode: "05 // CLOUD & DEVOPS",
    description:
      "Multi-stage containers, reverse proxies, cloud compute, CI/CD pipelines, and Linux server operations.",
    accentHex: "#85858B",
    items: [
      {
        id: "docker",
        name: "Docker",
        categoryId: "cloud-devops",
        iconPath: "/icons/toolkit/tech-docker.svg",
        summary:
          "Multi-stage Alpine builds and 6-service Compose stacks in production.",
        levelLabel: "CONTAINERS",
      },
      {
        id: "aws-ec2",
        name: "AWS EC2",
        categoryId: "cloud-devops",
        iconPath: "/icons/toolkit/tech-aws-ec2.svg",
        summary:
          "Cloud compute deployments for backend APIs and containerized workers.",
        levelLabel: "CLOUD",
      },
      {
        id: "nginx",
        name: "NGINX",
        categoryId: "cloud-devops",
        iconPath: "/icons/toolkit/tech-nginx.svg",
        summary:
          "Reverse proxy hardening, TLS routing, and generated DDoS mitigation rules.",
        levelLabel: "PROXY",
      },
      {
        id: "github-actions",
        name: "GitHub Actions",
        categoryId: "cloud-devops",
        iconPath: "/icons/toolkit/tech-githubactions.svg",
        summary:
          "Automated lint, test, and production deployment verification pipelines.",
        levelLabel: "CI/CD",
      },
      {
        id: "vercel",
        name: "Vercel",
        categoryId: "cloud-devops",
        iconPath: "/icons/toolkit/tech-vercel.svg",
        summary:
          "Production edge hosting powering all eight deployed portfolio projects.",
        levelLabel: "EDGE",
      },
      {
        id: "render",
        name: "Render",
        categoryId: "cloud-devops",
        iconPath: "/icons/toolkit/tech-render.svg",
        summary:
          "Managed cloud hosting for Python FastAPI and worker microservices.",
        levelLabel: "CLOUD",
      },
      {
        id: "linux",
        name: "Linux",
        categoryId: "cloud-devops",
        iconPath: "/icons/toolkit/tech-linux.svg",
        summary:
          "Shell workflows, socket troubleshooting, and process supervision.",
        levelLabel: "OS",
      },
      {
        id: "git",
        name: "Git",
        categoryId: "cloud-devops",
        iconPath: "/icons/toolkit/tech-git.svg",
        summary:
          "Disciplined branching strategies and atomic commit hygiene.",
        levelLabel: "VCS",
      },
      {
        id: "github",
        name: "GitHub",
        categoryId: "cloud-devops",
        iconPath: "/icons/toolkit/tech-github.svg",
        summary:
          "Source control, code review, and automated repository workflows.",
        levelLabel: "PLATFORM",
      },
    ],
  },

];

export const ALL_TECHNOLOGIES: TechnologyItem[] = TECHNOLOGY_CATEGORIES.flatMap(
  (category) => category.items,
);
