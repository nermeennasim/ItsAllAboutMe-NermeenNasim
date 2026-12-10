// Single source for site content.
// Facts come from "Nermeen Nasim Resume - Software Engineer.pdf" (8 Dec 2026)
// and the Founding Engineer resume (7 Dec 2026). Edit here, not in components.

export const RESUME_URL = "/Nermeen-Nasim-Resume.pdf";
export const EMAIL = "nimmi24.1990@gmail.com";
export const PHONE = { display: "(657) 217-4737", tel: "+16572174737" }; // as on the resume
export const LINKEDIN = "https://www.linkedin.com/in/n-nasim";
export const GITHUB = "https://github.com/nermeennasim";
export const MEDIUM = "https://medium.com/@nermeennasim";

export const proofTiles = [
	{ kind: "count" as const, value: 10, suffix: " months", label: "2 products and the Jesse agent, shipped by 1 engineer" },
	{ kind: "static" as const, value: "$0.0002", label: "per AI conversation turn on AWS Bedrock" },
	{ kind: "static" as const, value: "Nov 2025", label: "Winner, Microsoft AI Innovation Challenge" },
];

export const industries = ["Automotive", "Media", "Advertising", "Deathtech"];

export const companies = [
	"ENDevo",
	"Xytech Systems",
	"MoAd · Quantum OOH",
	"Unite Digital",
	"Greenvales IT",
	"Blue Sprout Agency",
	"Microsoft AI Innovation Challenge",
];

export type Visual = "tenants" | "chat" | "agents";

export interface FeaturedProject {
	eyebrow: string;
	name: string;
	summary: string;
	outcomes: string[];
	tags: string[];
	visual: Visual;
	links: { label: string; href: string }[];
}

export const featured: FeaturedProject[] = [
	{
		eyebrow: "ENDevo · B2B SaaS · Founding engineer",
		name: "Legacy Readiness OS",
		summary:
			"Multi-tenant SaaS for enterprise HR benefits, built from a blank repo. A 40-question coaching assessment became a deterministic, auditable platform with 5 weighted domains and 4 risk tiers.",
		outcomes: [
			"2 paying enterprise pilots secured before launch",
			"Per-tenant DynamoDB, S3 and KMS keys; STS-gated access",
			"Under $5,000 per client per year at 3,000-member scale",
		],
		tags: ["TypeScript", "React 18", "AWS CDK", "DynamoDB", "KMS", "Cognito", "SOC 2 readiness"],
		visual: "tenants",
		links: [{ label: "endevo.life", href: "https://endevo.life" }],
	},
	{
		eyebrow: "ENDevo · Agentic AI",
		name: "Jesse AI Agent",
		summary:
			"A conversational guide and digital-twin agent on AWS Bedrock that turns a 4–6 turn conversation into a structured, downloadable action plan across legal, financial, physical and digital domains.",
		outcomes: [
			"About $0.0002 per turn, roughly $2 a month per 1,000 members",
			"Model routing: low-cost models for volume, larger models only where needed",
			"Scoped to education and guidance, with structured, auditable output",
		],
		tags: ["AWS Bedrock", "LLM", "PostgreSQL", "Conversational AI"],
		visual: "chat",
		links: [{ label: "endevo.life", href: "https://endevo.life" }],
	},
	{
		eyebrow: "Microsoft AI Innovation Challenge · Winner, Nov 2025",
		name: "ChainReach AI",
		summary:
			"I led the winning team: a multi-agent platform for marketing personalization on Azure, where coordinated agents handle campaign automation, analysis and compliance checks.",
		outcomes: [
			"Winning team, Microsoft's November 2025 Innovation Challenge",
			"Featured on MS Dev Radio",
		],
		tags: ["Multi-Agent", "Azure AI", "React", "Node.js"],
		visual: "agents",
		links: [
			{ label: "Source code", href: "https://github.com/nermeennasim/chainreach-ai" },
			{ label: "Announcement", href: "https://techcommunity.microsoft.com/discussions/azure/the-november-innovation-challenge-winning-teams/4475579" },
			{ label: "MS Dev Radio", href: "https://www.youtube.com/watch?v=aoC48bp8WkI" },
			{ label: "The story", href: "https://medium.com/venturehq/the-3-am-code-review-that-led-to-a-top-3-finish-at-microsofts-ai-innovation-challenge-94a5cf368d14" },
		],
	},
];

export interface MoreProject {
	name: string;
	context: string;
	summary: string;
	tags: string[];
	href?: string;
}

export const moreWork: MoreProject[] = [
	{
		name: "Why Agents Fail",
		context: "Open source",
		summary: "Six progressive demos that detect, prevent and self-correct agent hallucinations, from Graph-RAG research to Amazon Bedrock AgentCore.",
		tags: ["Bedrock AgentCore", "Graph-RAG"],
		href: "https://github.com/nermeennasim/why-agents-fail-sample-for-amazon-agentcore",
	},
	{
		name: "My Final Playbook",
		context: "ENDevo · B2C",
		summary: "Consumer companion app with passwordless auth and MFA, append-only audit logging and a WCAG 2.1 AA front end.",
		tags: ["React", "TypeScript", "WCAG 2.1 AA"],
		href: "https://endevo.life",
	},
	{
		name: "Event Triggers",
		context: "Xytech · Media Pulse",
		summary: "Parsing, storing and extracting third-party REST and SOAP responses across JSON, XML and plain text.",
		tags: ["C#", "REST & SOAP", "XPath"],
		href: "https://knowledgebase.fabricdata.com/xytech/webhooks/event-trigger",
	},
	{
		name: "Migration Visualizer",
		context: "Xytech · Media Pulse",
		summary: "React Flow visualizer for customer migration from ScheduAll to Media Pulse, with Transmission Order sync over REST.",
		tags: ["React Flow", "TypeScript"],
		href: "https://knowledgebase.fabricdata.com/xytech/webhooks",
	},
	{
		name: "Media Pulse NextGen Mobile",
		context: "Xytech",
		summary: "Designed and developed the MVP for the NextGen mobile app on the Media Pulse framework.",
		tags: ["React", "Material UI", ".NET Core"],
		href: "https://xytechsystems-2.wistia.com/medias/r0607q3j5n",
	},
	{
		name: "Client websites",
		context: "Blue Sprout Agency",
		summary: "Next.js and Tailwind sites for Black Tie Events, Canada Cloud Solution and Blue Sprout Agency.",
		tags: ["Next.js", "Tailwind", "Vercel"],
		href: "https://bluesproutagency.com",
	},
];

export interface Role {
	company: string;
	industry?: string;
	title: string;
	period: string;
	highlights: string[];
	stack: string[];
}

export const roles: Role[] = [
	{
		company: "ENDevo",
		industry: "Deathtech",
		title: "Founding Engineer & Technical Co-Founder",
		period: "Jan 2026 — Present",
		highlights: [
			"Sole engineer for a multi-tenant B2B SaaS and a B2C companion app, shipped in about 10 months on React 18, TypeScript/Node.js, PostgreSQL and serverless AWS.",
			"Built the Jesse agent on AWS Bedrock at about $0.0002 per turn.",
			"Ship through Claude Code multi-agent workflows: spec-first plans, parallel subagents, test and security review agents as CI merge gates.",
		],
		stack: ["React 18", "TypeScript", "AWS", "Bedrock", "Claude Code"],
	},
	{
		company: "Blue Sprout Agency LLC",
		title: "Founder & Senior Software Engineer",
		period: "Jan 2025 — Present",
		highlights: [
			"Client web apps on Next.js, React and Tailwind, including a real estate investment portfolio site and product-analytics dashboards.",
			"Own design systems, data models and CI/CD for client projects.",
		],
		stack: ["Next.js", "React", "Tailwind", "Vercel"],
	},
	{
		company: "Xytech Systems (Media Pulse)",
		industry: "Media",
		title: "Software Engineer",
		period: "Jul 2023 — Dec 2025",
		highlights: [
			"Designed and developed the NextGen mobile MVP on the Media Pulse framework.",
			"Led Event Triggers and built the React Flow migration Visualizer; shipped across releases 10.4 – 11.2.",
		],
		stack: ["React", "TypeScript", "Material UI", ".NET Core"],
	},
	{
		company: "MoAd™ · Quantum OOH",
		industry: "Out-of-home advertising",
		title: "Front-End Developer (Contract)",
		period: "Jul 2023 — May 2024",
		highlights: ["IoT messaging pipelines and real-time position monitoring for vehicle-mounted devices on AWS; delivered the MVP web and mobile app."],
		stack: ["AWS IoT", "React", "Node.js"],
	},
	{
		company: "Unite Digital LLC",
		industry: "Automotive",
		title: "Software Developer",
		period: "Sep 2022 — Feb 2023",
		highlights: ["Built UniteConnect, a multi-tenant lead and deal management system running automotive sales transactions in production."],
		stack: ["C#", "React", "Azure Functions", "Cosmos DB"],
	},
	{
		company: "Greenvales IT Solution",
		industry: "Software house",
		title: "Software Engineer",
		period: "Jan 2021 — Aug 2022",
		highlights: ["Microservices with Docker and Kubernetes on .NET 5/6; led a team of 3 and improved Scrum team efficiency by 70%."],
		stack: [".NET 6", "Docker", "Kubernetes"],
	},
];

export const earlier =
	"Earlier: Software Engineer, Nanosoft Technologies (2012). Education: BCIT, Software Engineering · NED University of Engineering and Technology (2008 – 2011).";

export interface SkillGroup {
	title: string;
	blurb: string;
	icon: "bot" | "globe" | "server" | "cloud" | "shield" | "workflow";
	tags: string[];
	size: "lg" | "wide" | "sm";
}

export const skills: SkillGroup[] = [
	{
		title: "Agentic AI & LLMs",
		blurb: "Production agents on AWS Bedrock and a multi-agent software factory on Claude Code: subagents, skills, hooks and MCP servers, with review agents as merge gates.",
		icon: "bot",
		tags: ["Claude Code", "MCP", "AWS Bedrock", "Model routing", "Cursor", "Copilot"],
		size: "lg",
	},
	{
		title: "Secure multi-tenant SaaS",
		blurb: "Tenant isolation by design, per-tenant encryption, audit logging and cross-tenant tests in CI.",
		icon: "shield",
		tags: ["KMS", "STS", "Cognito MFA", "SOC 2", "GDPR"],
		size: "wide",
	},
	{
		title: "Frontend",
		blurb: "Accessible, mobile-first React to WCAG 2.1 AA.",
		icon: "globe",
		tags: ["React 18", "TypeScript", "Next.js", "Vite"],
		size: "sm",
	},
	{
		title: "Backend & APIs",
		blurb: "Typed services in C#/.NET and Node.js.",
		icon: "server",
		tags: [".NET 9", "Node.js", "PostgreSQL"],
		size: "sm",
	},
	{
		title: "Cloud & DevOps",
		blurb: "Serverless and containers on AWS and Azure, as code.",
		icon: "cloud",
		tags: ["Lambda", "CDK", "Azure Functions", "Docker"],
		size: "sm",
	},
	{
		title: "Integrations & IoT",
		blurb: "Partner systems and devices over REST, SOAP and real-time messaging.",
		icon: "workflow",
		tags: ["REST & SOAP", "JSON/XML", "IoT", "Service Bus"],
		size: "sm",
	},
];

// From LinkedIn → Licenses & certifications (Dec 2026 screenshot). Dates left off: verify before adding.
export const certifications: { name: string; issuer: string }[] = [
	{ name: "Microsoft Certified: Azure Fundamentals", issuer: "Microsoft" },
	{ name: "Agentic AI for Developers: Concepts and Application for Enterprises", issuer: "LinkedIn Learning" },
	{ name: "Introduction to Model Context Protocol by Anthropic", issuer: "LinkedIn Learning" },
	{ name: "The AI-Native SDLC Playbook by Anthropic", issuer: "LinkedIn Learning" },
	{ name: "Build AI Agents and Chatbots with LangGraph", issuer: "LinkedIn Learning" },
	{ name: "AI-Native Engineering Foundations", issuer: "LinkedIn Learning" },
	{ name: "Google Analytics Individual Qualification", issuer: "Google" },
	{ name: "Building a Cloud Career", issuer: "Amazon Web Services" },
];

export interface Article {
	title: string;
	href: string;
	category: "Technical" | "Architecture" | "Career" | "Personal Development";
	readTime: string;
}

export const articles: Article[] = [
	{ title: "The 3 AM Code Review That Led to a Top 3 Finish at Microsoft's AI Innovation Challenge", href: "https://medium.com/venturehq/the-3-am-code-review-that-led-to-a-top-3-finish-at-microsofts-ai-innovation-challenge-94a5cf368d14", category: "Technical", readTime: "12 min" },
	{ title: "10 GitHub Copilot Commands That Will Rocket Your Coding in 2025", href: "https://medium.com/@nermeennasim/10-github-copilot-commands-that-will-super-rocket-your-coding-in-2025-941c97924e9f", category: "Technical", readTime: "10 min" },
	{ title: "Email APIs in 2025: SendGrid vs Resend vs AWS SES", href: "https://medium.com/@nermeennasim/email-apis-in-2025-sendgrid-vs-resend-vs-aws-ses-a-developers-journey-8db7b5545233", category: "Technical", readTime: "12 min" },
	{ title: "Next.js and Clean Architecture for Scalable Web Apps", href: "https://medium.com/@nermeennasim/why-next-js-and-clean-architecture-matter-for-scalable-web-apps-346e669abcfc", category: "Architecture", readTime: "10 min" },
	{ title: "REST API Design: Best Practices and Implementation", href: "https://medium.com/@nermeennasim/best-practices-for-rest-api-design-implementation-and-testing-7a0d87e5b0f9", category: "Technical", readTime: "15 min" },
	{ title: "Context API vs. Reducers in React", href: "https://medium.com/@nimmi24.1990/context-api-vs-reducers-choosing-the-right-state-management-approach-in-react-8196fac16459", category: "Technical", readTime: "9 min" },
	{ title: "Front-End Interview Skills: HTML, CSS, React Challenges", href: "https://medium.com/@nermeennasim/boost-your-front-end-interview-skills-with-these-bite-sized-html-css-react-challenges-a1ddb7c9ba82", category: "Career", readTime: "8 min" },
	{ title: "Essential Skills to Master in 2025", href: "https://medium.com/@nimmi24.1990/10-essential-skills-to-master-in-2025-for-success-in-life-or-career-in-tech-3a38f047266a", category: "Career", readTime: "11 min" },
	{ title: "16 Personality Types: The Personality Transformation I Never Saw Coming", href: "https://medium.com/@nermeennasim/16-personality-types-from-istj-to-esfp-the-personality-transformation-i-never-saw-coming-c091a09025b6", category: "Personal Development", readTime: "9 min" },
	{ title: "Momentum Matters: Transform Your Life", href: "https://medium.com/@nimmi24.1990/momentum-matters-setting-goals-to-transform-your-life-and-keep-moving-forward-faf514275cf9", category: "Personal Development", readTime: "8 min" },
	{ title: "Managing Stress Day-to-Day", href: "https://medium.com/@nimmi24.1990/managing-stress-day-to-day-the-power-of-small-consistent-habits-38be67600b33", category: "Personal Development", readTime: "6 min" },
	{ title: "Unlock the Secret Power of Your Mind", href: "https://medium.com/@nermeennasim/unlock-the-secret-power-of-your-mind-how-this-book-can-transform-your-life-forever-806685217591", category: "Personal Development", readTime: "7 min" },
];
