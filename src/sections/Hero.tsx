import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import BlurText from "../components/bits/BlurText";
import CountUp from "../components/bits/CountUp";
import profile from "../assets/profile.jpg";
import { EMAIL, GITHUB, LINKEDIN, RESUME_URL, proofTiles } from "../data/profile";
import { spring } from "./motion";

export default function Hero() {
	return (
		<section id="top" className="hero" data-nav-dark>
			<div className="container hero-grid">
				<div>
					<motion.div
						className="status-chip"
						initial={{ opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={spring}>
						<span className="pulse-dot" aria-hidden="true" />
						<span>
							<strong>Founding Engineer</strong> at ENDevo · Microsoft AI Challenge winner 2025
						</span>
					</motion.div>

					<h1 className="sr-only">Nermeen Nasim: I build secure, agentic AI products.</h1>
					{/* Visual headline. The photo sits between "secure," and "agentic" via CSS order (see .hero-title in site.css). */}
					<div className="hero-title" aria-hidden="true">
						<BlurText
							text="I build secure, agentic AI products."
							trigger="load"
							animateBy="words"
							direction="bottom"
							delay={90}
						/>
						<motion.span
							className="hero-photo"
							initial={{ opacity: 0, scale: 0.6 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ ...spring, delay: 0.35 }}>
							<img
								src={profile}
								alt=""
								width={160}
								height={80}
								draggable={false}
								onContextMenu={(e) => e.preventDefault()}
							/>
						</motion.span>
					</div>

					<motion.p
						className="hero-intro"
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ ...spring, delay: 0.6 }}>
						I build products, and the factory that builds them. I'm <strong>Nermeen Nasim</strong>, a founding engineer who
						turns a founder's vision into a secure, enterprise-ready platform, with AI agents that plan, code, test and
						review alongside the team. Small team, big-team output.
					</motion.p>

					<motion.div
						className="hero-cta"
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ ...spring, delay: 0.72 }}>
						<a className="btn btn-primary" href={RESUME_URL} download>
							<Download size={18} aria-hidden="true" />
							Download resume
						</a>
						<a className="text-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
							LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
						</a>
						<a className="text-link" href={GITHUB} target="_blank" rel="noopener noreferrer">
							GitHub <ArrowUpRight size={16} aria-hidden="true" />
						</a>
						<a className="text-link" href={`mailto:${EMAIL}`}>
							Email <ArrowUpRight size={16} aria-hidden="true" />
						</a>
					</motion.div>
				</div>

				<ul className="proof" aria-label="Highlights">
					{proofTiles.map((tile, i) => (
						<motion.li
							key={tile.label}
							className="proof-tile"
							initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
							animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
							transition={{ ...spring, delay: 0.5 + i * 0.08 }}>
							<div className="proof-value">
								{tile.kind === "count" ? (
									<CountUp to={tile.value} from={0} duration={1.6} suffix={tile.suffix} trigger="load" />
								) : (
									tile.value
								)}
							</div>
							<div className="proof-label">{tile.label}</div>
						</motion.li>
					))}
				</ul>
			</div>
		</section>
	);
}
