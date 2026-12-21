
export const experience = [
  {
    company: "Learnway",
    role: "Fullstack Developer",
    period: "Dec 2025 – Apr 2026",
    location: "Remote",
    website: "https://learnway.xyz",
    stack: ["NestJS", "TypeScript", "Lisk Blockchain", "PostgreSQL", "Redis", "Smart Contracts"],
    description: "Full-stack development for blockchain-based educational platform on Lisk",
    highlights: [
      "Built full-stack platform for blockchain education app gamifying learning through point-based rewards and tokens",
      "Designed scalable NestJS APIs for user progress tracking, achievement systems, and Lisk blockchain reward distribution",
      "Integrated Lisk smart contracts for token rewards with secure wallet connections and transaction monitoring",
      "Built gamification systems with leaderboards, badges, and point-to-token conversion using PostgreSQL and Redis"
    ],
    bullets: [
      "Built full-stack platform for Learnway blockchain education app on Lisk blockchain",
      "Implemented scalable NestJS APIs for progress tracking and reward distribution",
      "Integrated Lisk smart contracts for token-based educational rewards",
      "Built gamification features including leaderboards and achievement systems"
    ]
  },
  {
    company: "Vivo",
    role: "Frontend Developer",
    period: "2024 – 2025",
    location: "Brazil (Remote)",
    website: "https://vivo.com.br",
    stack: ["React", "Node.js", "Java", "Framework Brasil", "Design System", "Microservices", "TypeScript"],
    description: "Frontend development for Vivo's B2B fixed-sales e-commerce platform",
    highlights: [
      "Built React frontend for Vivo's new B2B fixed-sales e-commerce platform as part of a newly ramped-up squad",
      "Implemented Vivo's proprietary Framework Brasil design system ensuring consistent UI patterns and brand compliance",
      "Integrated React frontend with Node.js BFF layer and Java-based microservices decoupling architecture",
      "Collaborated within a cross-functional squad to deliver scalable e-commerce solutions for Vivo's B2B segment"
    ],
    bullets: [
      "Developed React frontend for Vivo B2B fixed-sales e-commerce platform",
      "Implemented Framework Brasil design system components and guidelines",
      "Integrated with Node.js BFF and Java microservices decoupling layer",
      "Part of new squad ramp-up for Vivo's B2B e-commerce expansion"
    ]
  },
  {
    company: "Freedom Ghana",
    role: "Full-stack Developer",
    period: "2023 – Dec 2024",
    location: "Ghana (Remote)",
    website: "https://www.freedomghana.com/",
    stack: ["React", "Node.js", "Express", "MongoDB", "AWS", "Socket.IO", "Google Maps"],
    description: "Full-stack ride-hailing platform serving thousands of daily requests",
    highlights: [
      "Developed comprehensive e-hailing platform with React, Node.js, Express, and MongoDB serving thousands daily",
      "Architected RESTful APIs for real-time booking, driver dispatch, fare calculations, and payment processing with 99.9% uptime",
      "Built responsive admin dashboard with React, Tailwind CSS, and Redux for real-time monitoring",
      "Leveraged Google Maps Distance Matrix API with MongoDB geospatial indexes reducing wait times by 45%",
      "Deployed on AWS using EC2, RDS, S3, CloudFront with CI/CD through GitHub Actions"
    ],
    bullets: [
      "Built comprehensive ride-hailing platform with React and Node.js serving thousands of daily requests",
      "Architected real-time ride matching with Socket.IO and Google Maps API",
      "Deployed scalable AWS infrastructure with automated CI/CD pipelines",
      "Reduced average wait times by 45% through optimized driver-passenger matching"
    ]
  },
  {
    company: "Apache Airflow",
    client: "MLH Open Source Fellowship",
    role: "Open Source Contributor",
    period: "Sep 2026 – Dec 2026",
    location: "Remote",
    website: "https://airflow.apache.org/",
    stack: ["Python", "TypeScript", "Apache Airflow"],
    description: "Open source contributions to Apache Airflow through the MLH Open Source Fellowship: designed, built, and merged per-executor health reporting, tested and fixed the new TypeScript SDK, and fixed problems found in real use",
    highlights: [
      "Designed a per-executor health check feature for Apache Airflow, reusing the existing Jobs table and the scheduler's heartbeat pattern instead of adding a new data model",
      "Worked with Airflow maintainer Dennis Ferruzzi through several rounds of design review, then posted the proposal to the dev@airflow.apache.org mailing list, where maintainer Vincent Beck voiced support",
      "Scoped the work into two pull requests: scaffolding with no behavior change for existing executors, then a proof of concept for CeleryExecutor",
      "Landed PR #76410 (scaffolding) into apache/airflow:main after roughly twelve rounds of review from Dennis Ferruzzi, Vincent Beck, and reviewer o-nikolas",
      "Tested the TypeScript SDK 1.0.0 on Airflow 3.4.0 with a trial project of TypeScript and Python Dags, and wrote up 21 findings with the exact errors",
      "Shared the findings on GitHub issue #76370 and the dev mailing list; maintainer Zhe-You (Jason) Liu opened issue #77618 from them to add local testing for TypeScript Dags",
      "Fixed a false warning on approval and human-in-the-loop tasks in TypeScript SDK PR #77587, reworked it after review, and had it merged the next day",
      "Fixed a Dag processor that crashed over and over after the machine woke from sleep, by renewing its login token by clock time (PR #78977, merged by Ephraim Anierobi)",
      "Made the Security pages follow the theme the user picks, including the system setting, after a user asked about it on Slack (PR #78983, merged by Vincent Beck)",
      "Filed issue #79038 and fixed it so the Python client can test a complete connection by sending fields set to None as null (PR #79039, merged by Jarek Potiuk)"
    ],
    bullets: [
      "Designed a per-executor health check feature for Apache Airflow",
      "Posted the proposal to the dev@airflow.apache.org mailing list and built maintainer support",
      "Scoped the work into a scaffolding PR and a CeleryExecutor proof of concept",
      "Merged the scaffolding PR into apache/airflow:main after twelve rounds of maintainer review",
      "Merged a TypeScript SDK fix (#77587), and gave feedback that led to a planned local testing feature (#77618)",
      "Merged fixes for a Dag processor crash after sleep (#78977), the Security pages theme (#78983) and the Python client connection test (#79039)"
    ]
  },
  {
    company: "Aegis Protocol",
    role: "Lead Developer",
    period: "May 2026",
    location: "Ghent, Belgium (ETHGlobal Open Agents)",
    website: "https://app.aegisprotocol.uk",
    stack: ["TypeScript", "Solidity", "0G Storage/Compute", "Gensyn AXL", "ENS"],
    description: "On-chain accountability layer for AI agents, built at ETHGlobal Open Agents",
    highlights: [
      "Architected a decentralized AI agent accountability system across four distributed nodes (Witness, Verifier, Propagator, Memory) on a peer-to-peer mesh, with a deterministic 5-rule mandate engine that auto-fires remedy workflows on every verdict",
      "Built an audit-logging and provenance layer notarizing every agent decision with cryptographic merkle roots for full traceability",
      "Shipped a drop-in SDK integrating with LangChain, LangGraph, CrewAI, AutoGen, and ElizaOS, productizing agent-monitoring infrastructure for external developers"
    ],
    bullets: [
      "Architected a decentralized AI agent accountability system across four distributed nodes",
      "Built an audit-logging and provenance layer with cryptographic merkle roots",
      "Shipped a drop-in SDK integrating with LangChain, LangGraph, CrewAI, AutoGen, and ElizaOS"
    ]
  },
  {
    company: "Compass UOL",
    role: "Full Stack and AI/ML Developer",
    period: "Feb 2024 – Jul 2026",
    location: "Brazil (Remote)",
    website: "https://compass.uol/en/about-us/",
    stack: ["React", "Next.js", "Java", "Spring Boot", "Node.js", "NestJS", "TypeScript", "AWS"],
    description: "Full-stack and AI/ML development for enterprise applications",
    highlights: [
      "Built enterprise applications using React, Next.js, React Native, Spring Boot, Node.js, and NestJS",
      "Architected AI/ML solutions with AWS Textract, Lambda, and Bedrock for automated document processing",
      "Designed RAG systems for USP using LangChain, vector databases, and LLMs for intelligent Q&A",
      "Developed AI interview platform (Laila) for technical assessments across Brazil, Canada, and USA",
      "Built predictive analytics with AWS SageMaker for inventory optimization and demand forecasting",
      "Developed backend microservices with Spring Boot and NestJS implementing REST, GraphQL, and WebSockets",
      "Optimized databases achieving 35% improvement through MongoDB tuning, PostgreSQL indexing, and Redis caching",
      "Deployed on AWS using EC2, S3, Lambda, SageMaker, Bedrock, RDS, DynamoDB, and CloudWatch",
      "Engineered front-end features for client engagements including Invillia (React 18/TypeScript, Cypress/Jest) and Vivo (React B2B e-commerce, Node.js BFF integration)"
    ],
    bullets: [
      "Developed e-commerce and enterprise applications with React, Spring Boot, and modern tech stack",
      "Architected AI/ML solutions using AWS services including SageMaker and Bedrock",
      "Built RAG system for Universidade de São Paulo with LangChain and vector databases",
      "Optimized API performance achieving 35% improvement through caching and query tuning",
      "Engineered front-end features for client engagements including Invillia and Vivo"
    ]
  },
  {
    company: "Rewod Technologies",
    role: "Backend Developer",
    period: "Oct 2022 – Mar 2023",
    location: "Remote",
    website: "https://www.rewodtechnologies.com/",
    stack: ["Python", "Java", "Spring Boot", "Node.js", "REST APIs"],
    description: "Backend development and data processing systems",
    highlights: [
      "Developed internal tools and data processing pipelines using Python, Java Spring Boot, and Node.js",
      "Built RESTful APIs with Spring Boot implementing JPA repositories and authentication",
      "Created React components for internal dashboards improving operational visibility",
      "Designed efficient algorithms handling millions of records daily with optimized performance"
    ],
    bullets: [
      "Developed internal tools using Python and Java Spring Boot",
      "Created data processing pipelines handling millions of records daily",
      "Gained valuable full-stack development experience"
    ]
  }
]

export const certifications = [
  {
    name: "AWS Certified AI Practitioner", 
    issuer: "Amazon Web Services",
    date: "2024",
    verifyUrl: "https://aws.amazon.com/verification",
    description: "Expertise in AWS AI and machine learning services including SageMaker, Bedrock, Lex, Textract, Comprehend, and Rekognition with MLOps practices.",
    services: ['SageMaker', 'Bedrock', 'Lex', 'Textract', 'Comprehend', 'Rekognition']
  },
  {
    name: "Huawei Certified Network Associate (HCNA)",
    issuer: "Huawei",
    date: "2023",
    description: "Comprehensive networking fundamentals and technologies certification."
  }
]

export const education = [
  {
    degree: "Bachelor of Computer Science (Honours)",
    school: "",
    period: "",
    description: "Comprehensive study of Computer Science Fundamentals, Algorithms and Data Structures, Design Patterns, Object-Oriented Programming, Database Systems, Distributed Systems, Software Engineering, and Network Security."
  }
]

export const hackathons = [
  {
    name: "ETHGlobal Open Agents – Ghent",
    organizer: "ETHGlobal · 0G · Gensyn · ENS · KeeperHub",
    period: "May 2026",
    role: "Lead Developer",
    description: "Built Aegis Protocol — an on-chain accountability layer for AI agents — at ETHGlobal's Open Agents hackathon in Ghent, Belgium.",
    achievements: [
      "Architected four Gensyn AXL nodes (Witness, Verifier, Propagator, Memory) communicating over a P2P Yggdrasil mesh with no central coordinator",
      "Stored agent decision attestations on 0G Storage with real merkle rootHashes; 5-rule mandate engine verdict notarized via 0G Compute TEE",
      "Deployed AegisCourt.sol and AgentRegistry.sol (ERC-7857 iNFT) on 0G testnet; KeeperHub fires remedy workflows automatically on every verdict",
      "ENS *.aegis.eth subnames with live reputation readable from Ethereum via EIP-3668 CCIP-read — no bridge required",
      "Live production deployment at app.aegisprotocol.uk; drop-in SDK for LangChain, LangGraph, CrewAI, AutoGen, and ElizaOS"
    ]
  },
  {
    name: "MLH Production Engineering Hackfest 2026",
    organizer: "Major League Hacking (MLH)",
    period: "April 2026",
    role: "Production Engineer",
    description: "Built a production-grade URL shortener demonstrating SRE practices including horizontal scaling, Redis caching, full observability, and load testing under real traffic conditions.",
    achievements: [
      "Deployed 2 Flask instances behind Nginx on DigitalOcean with Docker Compose",
      "Implemented Redis caching on redirect and list endpoints, reducing error rate by 24% under 200 concurrent users",
      "Instrumented with Prometheus metrics and Grafana dashboards for real-time observability",
      "Load tested with k6 at 200 VUs, documented bottleneck analysis and before/after results",
      "Wrote failure mode documentation, runbook, and CI/CD pipeline with GitHub Actions"
    ]
  },
  {
    name: "EthGlobal Unite DeFi Hackathon",
    organizer: "EthGlobal, 1inch & Ethereum Developer Community",
    period: "July 25 – August 8, 2025",
    role: "Blockchain Developer",
    description: "Developed innovative cross-chain DeFi solutions addressing interoperability challenges",
    achievements: [
      "Built cross-chain DeFi solutions competing for $525,000 in bounties",
      "Collaborated with 1inch development team on multi-chain applications",
      "Implemented smart contract integrations aggregating liquidity across networks",
      "Designed unified dApp interfaces for seamless cross-chain experiences"
    ]
  },
  {
    name: "EthGlobal x Avail: Building Unchained Apps",
    organizer: "EthGlobal & Avail",
    period: "October 10 – 31, 2025",
    role: "Web3 Developer",
    description: "Built cross-chain applications using Avail Nexus SDK for seamless asset transfer",
    achievements: [
      "Developed cross-chain apps with Avail Nexus SDK for asset transfer without bridges",
      "Built DeFi payment solutions with Bridge & Execute and cross-chain swap features",
      "Architected intent systems for adaptive yield routing across chains",
      "Delivered technical documentation showcasing real-world cross-chain flows"
    ]
  }
]