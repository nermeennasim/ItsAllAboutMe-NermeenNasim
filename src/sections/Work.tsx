import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check, CircleCheck, KeyRound, Database, FolderLock } from "lucide-react";
import { featured, moreWork } from "../data/profile";
import type { FeaturedProject, Visual } from "../data/profile";
import { Reveal } from "./motion";

/* ---------- code-built visuals (illustrations, not screenshots) ---------- */

function TenantsVisual() {
	return (
		<>
			<div className="v-tenants">
				{["Tenant A", "Tenant B", "Tenant C"].map((t) => (
					<div className="v-tenant" key={t}>
						<h4>{t}</h4>
						<div className="v-chip">
							<Database size={13} aria-hidden="true" /> own table
						</div>
						<div className="v-chip">
							<FolderLock size={13} aria-hidden="true" /> own bucket prefix
						</div>
						<div className="v-chip">
							<KeyRound size={13} aria-hidden="true" /> own KMS key
						</div>
					</div>
				))}
			</div>
			<div className="v-gate">
				<span>CI gate · cross-tenant access test</span>
				<span className="v-pass">
					<CircleCheck size={14} aria-hidden="true" /> denied, as expected
				</span>
			</div>
		</>
	);
}

function ChatVisual() {
	return (
		<div className="v-chat">
			<div className="v-msg user">I don't know where to start with planning ahead.</div>
			<div className="v-msg agent">Let's take it one area at a time. A few questions, then you'll get a plan.</div>
			<div className="v-plan">
				<div className="v-plan-head">
					<span>action-plan.pdf</span>
					<span>4 domains</span>
				</div>
				<div className="v-domains">
					{["Legal", "Financial", "Physical", "Digital"].map((d) => (
						<div className="v-domain" key={d}>
							{d}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

function AgentsVisual() {
	const reduce = useReducedMotion();
	const nodes = [
		{ label: "Campaign agent", x: 18, y: 22 },
		{ label: "Analysis agent", x: 82, y: 22 },
		{ label: "Compliance agent", x: 18, y: 80 },
		{ label: "Content agent", x: 82, y: 80 },
	];
	return (
		<div className="v-agents">
			<svg className="edges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
				{nodes.map((n) => (
					<motion.line
						key={n.label}
						x1="50"
						y1="51"
						x2={n.x}
						y2={n.y}
						style={{ stroke: "rgba(var(--glow-rgb), 0.55)" }}
						strokeWidth="0.4"
						strokeDasharray="1.6 1.2"
						vectorEffect="non-scaling-stroke"
						animate={reduce ? undefined : { strokeDashoffset: [0, -5.6] }}
						transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
					/>
				))}
			</svg>
			<div className="v-node hub" style={{ left: "50%", top: "51%" }}>
				Orchestrator
			</div>
			{nodes.map((n) => (
				<div className="v-node" key={n.label} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
					{n.label}
				</div>
			))}
		</div>
	);
}

const visuals: Record<Visual, { el: () => JSX.Element; bar: string }> = {
	tenants: { el: TenantsVisual, bar: "isolation.diagram" },
	chat: { el: ChatVisual, bar: "jesse · conversation" },
	agents: { el: AgentsVisual, bar: "chainreach · agents" },
};

function Frame({ visual }: { visual: Visual }) {
	const ref = useRef<HTMLDivElement>(null);
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
	const rotateX = useTransform(scrollYProgress, [0, 1], [10, 0]);
	const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
	const V = visuals[visual];

	return (
		<div className="frame" ref={ref}>
			<motion.div className="frame-inner" style={reduce ? undefined : { rotateX, scale }}>
				<div className="frame-bar">
					<span className="frame-dots" aria-hidden="true">
						<span />
						<span />
						<span />
					</span>
					<span>{V.bar}</span>
				</div>
				<V.el />
				<p className="frame-caption">Illustration of the architecture, not a product screenshot</p>
			</motion.div>
		</div>
	);
}

function Feature({ project, index }: { project: FeaturedProject; index: number }) {
	return (
		<article className={`feature${index % 2 ? " is-flipped" : ""}`}>
			<Reveal className="feature-copy">
				<p className="eyebrow">{project.eyebrow}</p>
				<h3>{project.name}</h3>
				<p>{project.summary}</p>
				<ul className="outcomes">
					{project.outcomes.map((o) => (
						<li key={o}>
							<Check size={16} aria-hidden="true" />
							<span>{o}</span>
						</li>
					))}
				</ul>
				<div className="tags">
					{project.tags.map((t) => (
						<span className="tag" key={t}>
							{t}
						</span>
					))}
				</div>
				<div className="feature-links">
					{project.links.map((l) => (
						<a key={l.href} className="text-link" href={l.href} target="_blank" rel="noopener noreferrer">
							{l.label} <ArrowUpRight size={16} aria-hidden="true" />
						</a>
					))}
				</div>
			</Reveal>
			<Frame visual={project.visual} />
		</article>
	);
}

export default function Work() {
	return (
		<section id="work" className="section">
			<div className="container">
				<Reveal className="section-head">
					<p className="eyebrow">Selected work</p>
					<h2>Products I designed, built and shipped.</h2>
					<p>Three that show how I work: secure foundations, AI where it earns its cost, and a clear path to production.</p>
				</Reveal>

				{featured.map((p, i) => (
					<Feature key={p.name} project={p} index={i} />
				))}

				<div className="more">
					<Reveal>
						<h3>More work</h3>
					</Reveal>
					<ul className="more-list">
						{moreWork.map((p, i) => (
							<li key={p.name}>
								<Reveal delay={i * 0.05}>
									<a className="more-row" href={p.href} target="_blank" rel="noopener noreferrer">
										<span>
											<span className="more-name">{p.name}</span>
											<span className="more-context">{p.context}</span>
										</span>
										<span className="more-summary">{p.summary}</span>
										<span className="tags">
											{p.tags.map((t) => (
												<span className="tag" key={t}>
													{t}
												</span>
											))}
										</span>
										<ArrowUpRight className="more-arrow" size={20} aria-hidden="true" />
									</a>
								</Reveal>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
