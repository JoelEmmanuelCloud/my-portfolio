export const projects = [
  {
    slug: "airflow-executor-health-check",
    category: "fullstack",
    title: "Apache Airflow – Per-Executor Health Reporting",
    role: "Open Source Contributor",
    featured: false,
    links: {
      github: "https://github.com/apache/airflow/pull/76410",
    },
    stack: ["Python", "Apache Airflow"],
    summary: "Merged open source contribution to Apache Airflow through the MLH Open Source Fellowship, adding per-executor health reporting so operators can see when the Celery broker or Kubernetes pod manager an executor depends on has gone unhealthy, not just the scheduler itself.",
    context: "Airflow already reports Scheduler, Triggerer, and DagProcessor health through /api/v2/monitor/health, but executors have no equivalent. A hung executor currently just looks like 'the scheduler is stuck,' which sends operators chasing the wrong component.",
    challenge: "Designing a mechanism that adds executor visibility without risking the scheduler's main loop: a slow or hung executor health check can't be allowed to block scheduling itself.",
    solution: "Reused the existing Jobs table instead of a new data model, adding an ExecutorJob row and ExecutorHealth column. The scheduler polls each executor's get_executor_health() in its own worker thread with a timeout and an in-flight guard, so a hung executor can never stall the scheduler loop. Scoped into two pull requests: scaffolding first (no behavior change for existing executors), then a CeleryExecutor proof of concept.",
    impact: [
      "Proposal posted to dev@airflow.apache.org as a DISCUSS thread after several rounds of design review with Airflow maintainer Dennis Ferruzzi; maintainer Vincent Beck voiced support",
      "PR #76410 (scaffolding) merged into apache/airflow:main after roughly twelve rounds of review from Dennis Ferruzzi, Vincent Beck, and reviewer o-nikolas",
      "Design scoped to keep PR1 a no-behavior-change scaffold, de-risking review for a first-time contribution to a major Apache project"
    ],
    technologies: {
      backend: ["Python", "Apache Airflow scheduler internals", "Jobs table / SQLAlchemy models"]
    }
  },
  {
    slug: "airflow-typescript-sdk",
    category: "fullstack",
    title: "Apache Airflow TypeScript SDK: Trial, Feedback and Fix",
    role: "Open Source Contributor",
    featured: false,
    links: {
      github: "https://github.com/apache/airflow/pull/77587",
    },
    stack: ["TypeScript", "Node.js", "Python", "Apache Airflow"],
    summary: "Tested the new Apache Airflow TypeScript SDK on a real project, reported what was missing, and fixed a bug in it. The feedback led a maintainer to plan local testing for TypeScript Dags.",
    context: "Airflow 3.4 lets people write Dags in TypeScript through the @apache-airflow/ts-sdk package, which is still in beta. The maintainers asked for feedback on GitHub issue #76370 and the dev mailing list.",
    challenge: "Finding what real users would hit, not just reading the docs, and backing every point with an error message someone else can reproduce.",
    solution: "Built a trial project on Airflow 3.4.0 with ts-sdk 1.0.0: two TypeScript Dags and a Python Dag that calls TypeScript tasks, including task groups, branches, approval tasks and triggering other Dags. Wrote down 21 findings with exact errors, and posted a summary to the issue and the mailing list. Traced one false warning to the object that hands tasks their inputs: JavaScript checks it for a then method when an async function returns it, and the SDK logged that check as a missing input. Fixed it so those checks no longer log, while real inputs with the same names still work.",
    impact: [
      "PR #77587 reviewed, approved and merged into apache/airflow:main by maintainer Zhe-You (Jason) Liu the day after it was opened",
      "Feedback on local testing led to issue #77618, a planned feature to test TypeScript tasks and whole Dags without a running Airflow",
      "Agreed a split of the #77618 work with another contributor, pending the maintainer's choice of approach",
      "Trial project and full findings published at github.com/JoelEmmanuelCloud/airflow-ts-sdk-trial"
    ],
    technologies: {
      backend: ["TypeScript", "Node.js", "JavaScript Proxy", "Vitest"],
      platform: ["Apache Airflow 3.4", "@apache-airflow/ts-sdk 1.0.0", "Python Task SDK"]
    }
  },
  {
    slug: "airflow-real-use-fixes",
    category: "fullstack",
    title: "Apache Airflow: Fixes for Problems Found in Real Use",
    role: "Open Source Contributor",
    featured: false,
    links: {
      github: "https://github.com/apache/airflow/pull/78977",
    },
    stack: ["Python", "JavaScript", "Apache Airflow"],
    summary: "Three fixes merged into Apache Airflow, each for a problem a real user could hit: a Dag processor that kept crashing after the machine woke from sleep, Security pages that ignored the theme the user picked, and a Python client that could not test a complete connection.",
    context: "Both problems came from using Airflow, not from reading the code. The first showed up on a Mac while testing another pull request with the Dag processor running on its own. The second was a question a user asked in the #user-troubleshooting channel on the Airflow Slack. The third came up while testing a server change with the Python client release candidate.",
    challenge: "Making each fix small enough to review quickly, and proving it works with tests and real runs that a reviewer can repeat.",
    solution: "PR #78977: the command that renews the Dag processor's login token waited with a timer that stops while the machine sleeps, but the token expires by the clock. One sleep gave 47 crashes before the token was renewed. The command now works out the clock time to renew at and checks it every 5 seconds, so a new token arrives within about 5 seconds of waking. A new test fakes a one hour sleep with a fake clock. PR #78983: the Users, Roles and other Security pages took the theme only once, when the page loaded, and stayed light on a dark system. A small script now sets the theme before the styles load and applies it again when the user changes it or the system changes. Issue #79038 and PR #79039: the server needs every connection field when testing a full connection, with null for the empty ones, but the generated Python client dropped every field set to None, so the server refused the request. Moved the existing fix for another request body into a shared helper and used it for the connection test body, adding null only for the fields the caller set.",
    impact: [
      "PR #78977 reviewed, approved and merged into apache/airflow:main by maintainer Ephraim Anierobi on 14 Dec 2026, the day it was opened",
      "PR #78983 reviewed, approved and merged into apache/airflow:main by maintainer Vincent Beck on 14 Dec 2026, the day it was opened",
      "PR #79039 approved and merged into apache/airflow:main by maintainer Jarek Potiuk on 21 Dec 2026, closing issue #79038 that I filed",
      "Ran the token fix for 70 minutes with the token renewed every 5 minutes and no login errors",
      "Tested the theme fix in Chrome on macOS for each theme choice, with before and after screenshots in the pull request"
    ],
    technologies: {
      backend: ["Python", "Airflow CLI", "Execution API tokens", "pytest"],
      frontend: ["JavaScript", "Flask AppBuilder templates", "CSS color schemes"],
      tooling: ["Generated Python API client", "Breeze release tooling", "Pydantic"]
    }
  },
  {
    slug: "aegis-protocol",
    category: "blockchain",
    title: "Aegis Protocol – AI Agent Accountability Layer",
    role: "Lead Developer",
    featured: true,
    links: {
      live: "https://app.aegisprotocol.uk",
      github: "https://github.com/JoelEmmanuelCloud/aegis-protocol",
    },
    stack: [
      "TypeScript", "NestJS", "React", "Solidity", "0G Storage",
      "0G Compute (TEE)", "Gensyn AXL", "ENS", "EIP-3668", "ERC-7857",
      "LangGraph", "KeeperHub", "Docker", "Cloudflare"
    ],
    summary: "On-chain accountability layer for AI agents built at ETHGlobal Open Agents (Ghent, May 2026). Any agent can prove what it decided, why it decided it, and face consequences if it was wrong — using 0G Storage, Gensyn AXL mesh, ENS CCIP-read, and KeeperHub automation.",
    context: "AI agents increasingly make consequential decisions autonomously. Without a transparent audit trail and enforceable accountability, there is no way to verify what an agent did, why it did it, or impose consequences for violations. Aegis acts as a witness, verifier, and on-chain court for any agent framework.",
    challenge: "Building a production-grade decentralized accountability system at a hackathon: four independent AXL nodes communicating over a peer-to-peer mesh, 0G Storage for cryptographic decision proofs, a deterministic 5-rule mandate engine with TEE verification, ENS cross-chain reputation via EIP-3668 CCIP-read, and a live dashboard — all deployed and accessible to judges.",
    solution: "Architected four AXL nodes (Witness, Verifier, Propagator, Memory) over the Gensyn Yggdrasil mesh. Witness nodes upload attestations to 0G Storage with real merkle rootHashes. The Verifier runs a 5-rule mandate engine and notarizes verdicts via 0G Compute TEE. AegisCourt.sol records verdicts on-chain, KeeperHub fires remedy workflows, and each agent gets a *.aegis.eth ENS subname with live reputation readable from Ethereum via EIP-3668 CCIP-read — no bridge required.",
    impact: [
      "Four sponsor tracks integrated end-to-end: 0G Storage/KV/Compute, Gensyn AXL mesh, ENS EIP-3668 CCIP-read, KeeperHub automation",
      "Live production deployment at app.aegisprotocol.uk with real on-chain verdicts on 0G testnet",
      "ERC-7857 iNFT agent registry with ENS subnames resolvable cross-chain without bridges",
      "Deterministic 5-rule mandate engine with 0G Compute TEE notarization for tamper-proof verdicts",
      "Drop-in SDK for LangChain, LangGraph, CrewAI, AutoGen, and ElizaOS agents — one fetch call per decision"
    ],
    technologies: {
      blockchain: ["Solidity", "ERC-7857 iNFT", "AegisCourt.sol", "AgentRegistry.sol", "0G testnet", "Ethereum Sepolia"],
      storage: ["0G Storage", "0G KV", "0G Compute TEE", "Merkle rootHash"],
      mesh: ["Gensyn AXL", "ed25519 P2P nodes", "Yggdrasil mesh"],
      identity: ["ENS", "EIP-3668 CCIP-read", "ENSIP-25", "AegisCCIPResolver"],
      automation: ["KeeperHub", "Remedy workflows", "On-chain verdict execution"],
      backend: ["NestJS", "TypeScript", "Node.js", "Docker Compose"],
      frontend: ["React", "Vite", "Tailwind CSS", "MetaMask integration"],
      ai: ["LangGraph 1.x", "StateGraph", "0G Compute TEE inference"]
    }
  },
  {
    slug: "paul-wayne-gregory-chocolates",
    category: "ecommerce",
    title: "Paul Wayne Gregory Chocolates: Luxury Chocolate Storefront",
    role: "Full-stack Developer",
    featured: true,
    links: {
      live: "https://www.paulwaynegregory.com/",
      github: "https://github.com/JoelEmmanuelCloud/paulwaynegregory-web",
    },
    stack: [
      "Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4",
      "Shopify Storefront API", "Shopify Admin API", "Vercel"
    ],
    summary: "Full rebuild of the online shop for Paul Wayne Gregory, an award-winning UK chocolatier. A fast, video-led Next.js storefront on top of Shopify, with a custom gift box builder and live stock and pricing.",
    context: "The old site was a stock Shopify theme that looked like every other chocolate brand, with every product marked sold out behind a closed banner. Paul wanted a luxury site with real personality, a story behind each range, and a way for customers to design their own chocolate box. The shop launched shipping within the UK only, with UPS as the courier.",
    challenge: "Keeping the hand-written brand copy and cinematic pages fully custom while Shopify stays the single source for stock, prices, cart and checkout, and connecting orders to a third-party warehouse so they ship without manual work.",
    solution: "Built a headless Next.js App Router storefront that reads products and runs the cart through the Shopify Storefront GraphQL API from Server Components and Server Actions. Product copy lives in code and merges with live Shopify data. A signed Shopify webhook clears the product cache the moment a product changes, so new items appear without a redeploy. Worked with the client and the fulfilment partner MyInline to fix order routing, warehouse and shipping name mapping, then proved it with a real end-to-end test order.",
    impact: [
      "Live in production at paulwaynegregory.com, moved from the old Shopify theme to Vercel with a DNS cutover",
      "Multi-step Bespoke Box builder: pick a box and colour, choose truffles, add a message, review, then add to cart, with shareable saved designs",
      "Shop updates within seconds of a Shopify product change through an HMAC-verified webhook",
      "Orders flow to the MyInline warehouse with no manual steps, confirmed by a passing real test order",
      "Dedicated Windrush Collection page and product, plus product reviews saved through the Shopify Admin API",
      "Pre-launch coming soon gate with a secret preview link so the client could review the site before go-live"
    ],
    technologies: {
      frontend: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
      commerce: ["Shopify Storefront API (GraphQL)", "Shopify Admin API", "Shopify Webhooks"],
      backend: ["Server Components", "Server Actions", "Cookie-based Cart"],
      integrations: ["MyInline Fulfilment", "UPS Shipping"],
      devops: ["Vercel", "Image and Video Compression Scripts"]
    }
  },
  {
    slug: "pe-hackathon-url-shortener",
    category: "devops",
    title: "Production URL Shortener – MLH PE Hackfest 2026",
    role: "Production Engineer",
    featured: true,
    links: {
      live: "https://github.com/JoelEmmanuelCloud/pe-hackathon",
    },
    stack: [
      "Flask", "PostgreSQL", "Redis", "Nginx", "Docker", "Prometheus", "Grafana", "k6", "GitHub Actions"
    ],
    summary: "Production-grade URL shortener built for the MLH Production Engineering Hackathon, demonstrating SRE practices: horizontal scaling, Redis caching, observability, load testing, and incident runbooks.",
    context: "Built during the MLH PE Hackfest 2026 to demonstrate real-world production engineering skills including reliability, scalability, and observability on a constrained single-node deployment.",
    challenge: "Designing a system that handles high concurrency on a 512MB/1vCPU droplet while maintaining low latency, full observability, and graceful failure handling across all components.",
    solution: "Deployed 2 Flask instances behind Nginx for horizontal scaling, implemented Redis caching on redirect lookups and list endpoints with cache invalidation, instrumented with Prometheus metrics, visualised in Grafana, and load tested with k6 at 200 concurrent users.",
    impact: [
      "Redis caching reduced error rate from 1.68% to 1.28% (24% improvement) under 200 concurrent users",
      "Health endpoint reports DB and cache status independently, enabling precise incident diagnosis",
      "Failure mode documentation covering 6 failure scenarios with expected responses and recovery steps",
      "CI/CD pipeline (GitHub Actions) running tests on every push and PR",
      "Runbook and deploy guide enabling repeatable zero-downtime deployments"
    ],
    technologies: {
      backend: ["Flask", "Python", "Peewee ORM", "PostgreSQL", "Redis"],
      infrastructure: ["Docker", "Docker Compose", "Nginx", "DigitalOcean"],
      observability: ["Prometheus", "Grafana", "Structured JSON Logging"],
      testing: ["k6 Load Testing", "pytest", "GitHub Actions CI"]
    }
  },
  {
    slug: "learnway-blockchain",
    category: "blockchain",
    title: "Learnway – Blockchain Education Platform",
    role: "Fullstack Developer",
    featured: true,
    links: {
      live: "https://learnway.xyz/",
      company: "https://learnway.xyz/"
    },
    stack: [
      "NestJS", "TypeScript", "Lisk Blockchain", "PostgreSQL",
      "Redis", "Smart Contracts", "Web3"
    ],
    summary: "Full-stack platform for a blockchain-based educational application on Lisk blockchain that gamifies learning through point-based rewards and token incentives.",
    context: "Learnway combines education with blockchain technology to create engaging learning experiences. Students earn tokens for completing milestones, creating a gamified ecosystem that incentivizes continuous learning.",
    challenge: "Building a scalable full-stack system to handle user progress tracking, achievement systems, and blockchain reward distribution while maintaining performance and security.",
    solution: "Designed and built the full platform using NestJS APIs with TypeScript for robust type safety. Integrated Lisk smart contracts for token rewards, built gamification systems with leaderboards and badges, optimized with PostgreSQL and Redis.",
    impact: [
      "Scalable APIs handling user progress tracking and achievement systems on Lisk blockchain",
      "Secure wallet connections and blockchain transaction monitoring for milestone completions",
      "Gamification systems with leaderboards, badges, and point-to-token conversion",
      "Comprehensive testing and CI/CD pipelines ensuring reliable blockchain integrations"
    ],
    technologies: {
      backend: ["NestJS", "TypeScript", "PostgreSQL", "Redis"],
      blockchain: ["Lisk Blockchain", "Smart Contracts", "Web3.js", "Token Systems"],
      gamification: ["Leaderboards", "Badges", "Point Systems", "Reward Distribution"],
      devops: ["CI/CD", "Testing", "Monitoring"]
    }
  },
  {
    slug: "freedom-ride-hailing",
    category: "ridehailing",
    title: "Freedom – Ride Hailing Platform",
    role: "Full-stack Developer",
    featured: true,
    links: {
      live: "https://www.freedomghana.com/",
    },
    stack: [
      "React", "Node.js", "MongoDB", "AWS EC2", "Socket.IO", 
      "Google Maps", "Paystack", "Redis", "GitHub Actions"
    ],
    summary: "Production ride-hailing platform serving thousands of daily ride requests across multiple Ghanaian cities with real-time matching and secure payments.",
    context: "Freedom provides reliable transportation services in Ghana, connecting passengers with drivers through an intuitive mobile platform. The system handles real-time ride booking, driver dispatch, and payment processing.",
    challenge: "Building complete ride-hailing ecosystem with real-time features, payment integration, scalable infrastructure, and 99.9% uptime for production traffic.",
    solution: "Full-stack solution with React frontend, Node.js/Express backend, real-time Socket.IO communication, MongoDB with geospatial indexes, and comprehensive AWS deployment with automated CI/CD.",
    impact: [
      "Real-time ride matching with optimized distance calculation reducing wait times by 45%",
      "Automated CI/CD pipeline with GitHub Actions and AWS CodeDeploy",
      "Scalable infrastructure handling thousands of daily requests with 99.9% uptime",
      "Integrated payment processing with Paystack and automated notifications"
    ],
    technologies: {
      frontend: ["React", "JavaScript", "Tailwind CSS", "Redux"],
      backend: ["Node.js", "Express", "MongoDB", "Socket.IO"],
      cloud: ["AWS EC2", "RDS", "S3", "CloudFront", "Redis", "GitHub Actions"],
      integrations: ["Google Maps", "Paystack", "SendGrid", "Twilio"]
    }
  },
  {
    slug: "ethglobal-defi",
    category: "defi",
    title: "EthGlobal Unite DeFi – Cross-chain Solutions",
    role: "Blockchain Developer",
    featured: false,
    links: {
      live: "https://ethglobal.com/events/unite",
    },
    stack: [
      "Solidity", "Ethereum", "1inch", "Web3.js", "React", 
      "Smart Contracts", "DeFi Protocols"
    ],
    summary: "Innovative cross-chain DeFi solutions addressing interoperability challenges, competing for $525,000 in bounties at EthGlobal Unite hackathon.",
    context: "Cross-chain interoperability remains a major challenge in DeFi. Users struggle to move assets between networks efficiently, limiting liquidity access and trading opportunities.",
    challenge: "Building seamless multi-chain applications enabling users to move assets effortlessly between blockchain networks while maintaining security and minimizing costs.",
    solution: "Developed smart contract integrations aggregating liquidity across multiple chains, created unified dApp interfaces, and implemented cross-chain communication patterns using 1inch's tech stack.",
    impact: [
      "Smart contracts aggregating liquidity across multiple blockchain networks",
      "Reduced slippage and improved trading efficiency through unified liquidity pools",
      "Intuitive dApp interfaces allowing access to all liquidity from single entry point",
      "Presented solutions to industry leaders demonstrating deep DeFi protocol understanding"
    ],
    technologies: {
      blockchain: ["Ethereum", "Solidity", "Smart Contracts", "1inch Protocol"],
      frontend: ["React", "Web3.js", "Ethers.js"],
      defi: ["Liquidity Aggregation", "Cross-chain Swaps", "DEX Integration"]
    }
  },
  {
    slug: "ethglobal-avail",
    category: "blockchain",
    title: "EthGlobal x Avail – Unchained Apps",
    role: "Web3 Developer",
    featured: false,
    links: {
      live:"https://ethglobal.com/events/ethonline2025",
    },
    stack: [
      "Avail Nexus SDK", "Solidity", "Web3", "React", 
      "Cross-chain", "DeFi", "Smart Contracts"
    ],
    summary: "Cross-chain applications leveraging Avail Nexus SDK for seamless asset transfer and liquidity sharing across multiple blockchain networks.",
    context: "Traditional blockchain bridges create fragmentation, requiring users to manage multiple wallets, switch networks constantly, and pay high fees for cross-chain operations.",
    challenge: "Building unified cross-chain experiences allowing users to interact with multiple blockchains simultaneously without traditional bridge limitations.",
    solution: "Implemented Avail's Bridge & Execute functionality and cross-chain swap (XCS) features. Architected intent systems for adaptive yield routing and automated fund management across chains.",
    impact: [
      "Seamless asset transfer across multiple blockchains without bridge limitations",
      "Unified token spending across different chains without switching contexts",
      "Adaptive yield routing automatically moving funds to highest APY opportunities",
      "Comprehensive technical documentation showcasing real-world cross-chain flows"
    ],
    technologies: {
      blockchain: ["Avail Nexus SDK", "Solidity", "Multi-chain"],
      features: ["Bridge & Execute", "Cross-chain Swaps", "Intent Systems"],
      frontend: ["React", "Web3.js", "dApp Interface"]
    }
  },
  {
    slug: "vivo-b2b-ecommerce",
    category: "ecommerce",
    title: "Vivo – B2B Fixed-Sales E-commerce",
    role: "Frontend Developer",
    featured: false,
    links: {
      company: "https://vivo.com.br",
    },
    stack: [
      "React", "TypeScript", "Node.js", "Java", "Framework Brasil", "Design System", "Microservices"
    ],
    summary: "Frontend development for Vivo's new B2B fixed-sales e-commerce platform as part of a newly ramped-up squad, building on Brazil's largest telecom infrastructure.",
    context: "Vivo requested the ramp-up of a new squad to build a dedicated e-commerce platform for B2B fixed-sales. The platform required strict adherence to Vivo's proprietary Framework Brasil design system and integration with a layered microservices architecture.",
    challenge: "Building a consistent and scalable React frontend aligned with Framework Brasil's design system premises, while integrating seamlessly with Node.js BFF layers and Java-based microservices decoupling architecture.",
    solution: "Developed React components following Framework Brasil design system guidelines, integrated with Node.js BFF APIs, and collaborated with the cross-functional squad to deliver a cohesive B2B e-commerce experience.",
    impact: [
      "Delivered React frontend for Vivo's new B2B fixed-sales e-commerce platform",
      "Implemented Framework Brasil design system ensuring brand compliance and UI consistency",
      "Integrated with Node.js BFF and Java microservices decoupling layer",
      "Contributed to successful squad ramp-up for Vivo's B2B e-commerce expansion"
    ],
    technologies: {
      frontend: ["React", "TypeScript", "Framework Brasil", "Design System"],
      backend: ["Node.js", "BFF Layer"],
      microservices: ["Java", "Decoupling Architecture"],
    }
  },
  {
    slug: "red-warehouse-system",
    category: "logistics",
    title: "RED Transport – Warehouse Management System",
    role: "Full-stack Developer (Freelance)",
    featured: false,
    links: {
      company: "https://www.redtransportltd.com/",
    },
    stack: [
      "Odoo Framework", "Python", "XML", "PostgreSQL", 
      "QR Codes", "JavaScript", "Custom Modules"
    ],
    summary: "Complete warehouse management system for RED Transport Limited, a leading maritime logistics company.",
    context: "RED Transport manages complex maritime cargo operations requiring efficient inventory tracking, vessel management, and automated billing for customs compliance.",
    challenge: "Building comprehensive warehouse system with inventory tracking, prepaid storage, vessel management, and automated billing tailored to maritime logistics requirements.",
    solution: "Developed custom Odoo modules with inventory tracking, QR code scanning for put-away processes, real-time stock monitoring, and integrated reporting dashboards.",
    impact: [
      "Custom inventory modules with prepaid storage and vessel management features",
      "QR code scanning reducing manual errors by 90% in receiving and dispatching",
      "Responsive UI components reducing average processing time by 35%",
      "Real-time dashboards for warehouse operations, utilization, and financial reconciliation"
    ],
    technologies: {
      framework: ["Odoo", "Python", "XML", "JavaScript"],
      database: ["PostgreSQL", "Custom Queries"],
      features: ["QR Code Scanning", "Inventory Tracking", "Billing Automation", "Reporting"]
    }
  },
  {
    slug: "laila-ai-hiring",
    category: "ai",
    title: "Laila – AI Hiring Platform",
    role: "Frontend Developer",
    featured: false,
    links: {
      company: "https://invillia.ai/en/home",
    },
    stack: [
      "React", "Redux", "Tailwind CSS", "Material UI", 
      "WebSockets", "REST APIs"
    ],
    summary: "AI-powered interview platform conducting automated technical and behavioral assessments for candidates across Brazil, Canada, and USA.",
    context: "Invillia needed scalable interview solution to evaluate candidates efficiently across international markets while maintaining consistency and reducing recruiter workload.",
    challenge: "Building responsive interview interfaces with real-time AI interactions, complex state management, and seamless integration with AI backend services.",
    solution: "Developed React interfaces with Redux state management, WebSocket connections for real-time interviews, and reusable UI components with Tailwind CSS and Material UI.",
    impact: [
      "Responsive interview interfaces for candidate sessions and recruiter dashboards",
      "Complex state management handling multiple assessment stages and real-time updates",
      "Reusable UI components maintaining design consistency across regions",
      "Real-time conversational interviews with automated evaluation and instant feedback"
    ],
    technologies: {
      frontend: ["React", "Redux", "Tailwind CSS", "Material UI"],
      realtime: ["WebSockets", "Real-time Updates"],
      integration: ["REST APIs", "AI Backend Services"]
    }
  },
  {
    slug: "usp-rag-education",
    category: "ai",
    title: "USP – Educational RAG Application",
    role: "AI/ML Developer",
    featured: false,
    links: {
      company: "https://compass.uol/en/about-us/",
    },
    stack: [
      "LangChain", "AWS Textract", "AWS Bedrock", "Pinecone", 
      "React", "Python", "Vector Databases"
    ],
    summary: "Retrieval-Augmented Generation application for Universidade de São Paulo enabling intelligent question-answering for educational content.",
    context: "USP needed intelligent system allowing students and faculty to interact conversationally with vast academic materials, lecture notes, and research papers.",
    challenge: "Building accurate question-answering system with document processing pipelines, semantic search, and optimized retrieval for educational queries.",
    solution: "Implemented LangChain with large language models and vector databases (Pinecone/Weaviate). Built document processing with AWS Textract and React-based natural language search interface.",
    impact: [
      "Intelligent question-answering with conversational interaction for educational queries",
      "Document processing pipelines for academic materials and research papers",
      "Advanced embedding strategies improving response relevance by 40%",
      "Natural language search interface for students and faculty"
    ],
    technologies: {
      ai: ["LangChain", "AWS Bedrock", "Large Language Models", "NLP"],
      processing: ["AWS Textract", "Document Processing", "Custom Workflows"],
      search: ["Pinecone", "Weaviate", "Vector Embeddings", "Semantic Search"],
      frontend: ["React", "Natural Language Interface"]
    }
  },
  {
    slug: "invillia-enterprise-ai",
    category: "enterprise",
    title: "Invillia – Enterprise AI Applications",
    role: "Frontend Engineer", 
    featured: false,
    links: { 
      live: "https://invillia.ai/en/home" 
    },
    stack: ["React", "TypeScript", "Enterprise UI"],
    summary: "Frontend development for enterprise AI/automation platforms with complex business workflows and high performance requirements.",
    challenge: "Building robust frontend interfaces for enterprise AI applications with seamless API integration and type safety.",
    solution: "React components with TypeScript for type safety, modern UI patterns, and effective cross-functional team collaboration.",
    impact: [
      "Scalable frontend components for AI workflows",
      "Enhanced code quality through TypeScript implementation",
      "Effective collaboration with cross-functional teams"
    ],
    technologies: {
      frontend: ["React", "TypeScript", "Modern UI"],
      integration: ["REST APIs", "Enterprise Systems"]
    }
  },
  {
    slug: "mumalieff-ecommerce",
    category: "ecommerce",
    title: "Mumalieff – E-commerce Platform",
    role: "Full-stack Developer",
    featured: false,
    links: { 
      live: "https://www.mumalieff.com/" 
    },
    stack: ["React", "Node.js", "MongoDB", "Paystack"],
    summary: "Complete e-commerce solution for branded T-shirts with modern storefront, product catalog, and secure payment processing.",
    challenge: "Creating full e-commerce experience with shopping cart, inventory management, and payment integration.",
    solution: "React storefront with Node.js backend, MongoDB database, integrated Paystack payments, and automated customer communications.",
    impact: [
      "Modern responsive e-commerce interface",
      "Secure payment processing integration",
      "Automated customer communication system"
    ],
    technologies: {
      frontend: ["React", "JavaScript"],
      backend: ["Node.js", "MongoDB"],
      integrations: ["Paystack", "SendGrid"]
    }
  },
  {
    slug: "gilt-counselling",
    category: "healthcare",
    title: "Gilt Counselling – Professional Website",
    role: "Full-stack Developer",
    featured: false,
    links: { 
      live: "https://giltcounselling.com/" 
    },
    stack: ["Next.js", "TidyCal", "SendGrid"],
    summary: "Professional counselling website with integrated booking system and secure passwordless authentication.",
    challenge: "Creating trustworthy healthcare website with seamless appointment booking and secure client communications.",
    solution: "Next.js website with TidyCal booking integration, magic-link authentication, and automated email communications via SendGrid.",
    impact: [
      "Professional website enhancing client trust",
      "Seamless appointment booking system",
      "Secure passwordless authentication"
    ],
    technologies: {
      frontend: ["Next.js", "React"],
      integrations: ["TidyCal", "SendGrid", "Magic-link Auth"]
    }
  },
  {
    slug: "nsight-ai-chatbot",
    category: "ai",
    title: "nSight Live – AI Customer Support",
    role: "AI Developer",
    featured: false,
    links: { 
      company: "https://nsightlive.com/" 
    },
    stack: ["Amazon Lex", "Bedrock", "React", "Lambda", "Twilio"],
    summary: "AI-powered customer support bot for automotive dealerships with knowledge base integration and multi-channel communication.",
    challenge: "Building sophisticated AI chatbot with natural language understanding, accurate responses, and multi-channel delivery.",
    solution: "Amazon Lex and Bedrock (Claude 3.5) implementation with React admin panel, Lambda serverless pipeline, and Twilio Flex integration.",
    impact: [
      "Automated customer support with AI responses and knowledge base queries",
      "Admin panel for bot management and conversation monitoring",
      "Multi-channel communication (SMS, email, web) improving engagement by 60%",
      "Reduced average response times by 75% while maintaining satisfaction"
    ],
    technologies: {
      ai: ["Amazon Lex", "Amazon Bedrock", "Claude 3.5"],
      backend: ["AWS Lambda", "DynamoDB", "EventBridge"],
      frontend: ["React", "Admin Dashboard"],
      integration: ["Twilio Flex", "Multi-channel Communication"]
    }
  },
  {
    slug: "fipl-website",
    category: "energy",
    title: "FIPL – Corporate Website & Admin Platform",
    role: "Full-stack Developer (Freelance)",
    featured: false,
    links: {
      live: "https://fipl-ng.com/",
      github: "https://github.com/JoelEmmanuelCloud/fipl-website",
    },
    stack: [
      "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui",
      "Supabase", "PostgreSQL", "Google Gemini", "Resend", "Web Push", "GitHub Actions"
    ],
    summary: "Production corporate website and admin console for First Independent Power Limited (FIPL), a Nigerian independent power producer operating four gas turbine plants with 541MW combined capacity.",
    context: "FIPL needed a public-facing website covering its power plants, sustainability initiatives, careers, and vendor registration, alongside an internal console non-technical staff could use to manage news, job listings, media, and site content without developer involvement.",
    challenge: "Building a server-rendered marketing site backed by dynamic, editable content, a role-based admin system with three permission tiers, and an AI chatbot that could answer visitor questions safely without exposing internal data or being manipulated by prompt injection.",
    solution: "Built on Next.js 14 App Router with Supabase (PostgreSQL, Row Level Security) as the content and data layer, with graceful degradation if Supabase is unreachable. Implemented cookie-session admin auth with owner/content/HR role tiers behind middleware, a Tiptap-powered content editor, Resend for transactional email, Web Push (VAPID) for admin alerts, and a Gemini-powered chatbot with prompt-injection and profanity filtering.",
    impact: [
      "Public site covering four power plants (541MW combined capacity) with dynamic, database-backed content",
      "Three-tier role-based admin console for managing news, jobs, media, testimonials, and page content without code changes",
      "AI chatbot answering visitor questions with prompt-injection and profanity filtering",
      "Vendor registration and job application workflows with automated email notifications via Resend",
      "CI pipeline (GitHub Actions) with ESLint and Prettier, deployed serverlessly on Vercel"
    ],
    technologies: {
      frontend: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
      backend: ["Supabase", "PostgreSQL", "Row Level Security", "Cookie-session Auth"],
      ai: ["Google Gemini 2.5 Flash", "Prompt-injection Filtering"],
      integrations: ["Resend", "Web Push (VAPID)", "Recharts", "Tiptap"],
      devops: ["GitHub Actions CI", "Vercel"]
    }
  }
]

export const otherEngagements = [
  {
    name: "Compass UOL",
    url: "https://compass.uol/en/about-us/",
    role: "Software Developer",
    period: "Feb 2024 – Jul 2026"
  },
  {
    name: "SLB",
    url: "https://www.slb.com/",
    role: "Automation Project",
    period: "Project"
  },
  {
    name: "Rewod Technologies", 
    url: "https://www.rewodtechnologies.com/",
    role: "Backend Developer",
    period: "Oct 2022 – Mar 2023"
  }
]