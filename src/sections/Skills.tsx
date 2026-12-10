import { Bot, Cloud, Globe, Server, ShieldCheck, Workflow } from "lucide-react";
import SpotlightCard from "../components/bits/SpotlightCard";
import { certifications, skills } from "../data/profile";
import type { SkillGroup } from "../data/profile";
import { Reveal } from "./motion";

const icons: Record<SkillGroup["icon"], typeof Bot> = {
	bot: Bot,
	globe: Globe,
	server: Server,
	cloud: Cloud,
	shield: ShieldCheck,
	workflow: Workflow,
};

export default function Skills({ themeMode }: { themeMode: "light" | "dark" }) {
	const dark = themeMode === "dark";
	return (
		<section id="skills" className="section">
			<div className="container">
				<Reveal className="section-head">
					<p className="eyebrow">Skills</p>
					<h2>What I bring to a team.</h2>
				</Reveal>

				<div className="bento">
					{skills.map((s, i) => {
						const Icon = icons[s.icon];
						return (
							<Reveal key={s.title} delay={i * 0.05} className={s.size === "sm" ? undefined : s.size}>
								<SpotlightCard
									theme={dark ? "dark" : "light"}
									spotlightColor={dark ? "rgba(var(--glow-rgb), 0.22)" : "rgba(var(--glow-deep-rgb), 0.14)"}
									className={`skill-card${s.size === "lg" ? " is-lg" : ""}`}
									style={{ background: "var(--paper)" }}>
									<span className="skill-icon" aria-hidden="true">
										<Icon size={22} />
									</span>
									<h3>{s.title}</h3>
									<p>{s.blurb}</p>
									<div className="tags">
										{s.tags.map((t) => (
											<span className="tag" key={t}>
												{t}
											</span>
										))}
									</div>
								</SpotlightCard>
							</Reveal>
						);
					})}
				</div>

				<Reveal className="certs">
					<h3>Certifications</h3>
					<ul>
						{certifications.map((c) => (
							<li key={c.name}>{c.name}</li>
						))}
					</ul>
				</Reveal>
			</div>
		</section>
	);
}
