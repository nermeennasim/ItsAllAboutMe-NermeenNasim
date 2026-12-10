import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Download } from "lucide-react";
import { RESUME_URL, earlier, roles } from "../data/profile";
import { Reveal } from "./motion";

export default function Experience() {
	const listRef = useRef<HTMLOListElement>(null);
	const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
	const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });

	return (
		<section id="experience" className="section">
			<div className="container exp-grid">
				<aside className="exp-aside">
					<Reveal>
						<p className="eyebrow">Experience</p>
						<h2 style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)", marginTop: "1rem" }}>
							From .NET services to production AI agents.
						</h2>
						<a className="btn btn-primary" href={RESUME_URL} download>
							<Download size={18} aria-hidden="true" />
							Download resume
						</a>
						<div className="exp-progress" aria-hidden="true">
							<motion.div style={{ scaleY: fill }} />
						</div>
					</Reveal>
				</aside>

				<div>
					<ol className="roles" ref={listRef}>
						{roles.map((r) => (
							<li className="role" key={r.company + r.period}>
								<p className="role-period">{r.period}</p>
								<Reveal>
									<h3>{r.title}</h3>
									<p className="role-company">
										{r.company}
										{r.industry && <span className="role-industry"> · {r.industry}</span>}
									</p>
									<ul>
										{r.highlights.map((h) => (
											<li key={h}>{h}</li>
										))}
									</ul>
									<div className="tags">
										{r.stack.map((s) => (
											<span className="tag" key={s}>
												{s}
											</span>
										))}
									</div>
								</Reveal>
							</li>
						))}
					</ol>
					<p className="exp-earlier">{earlier}</p>
				</div>
			</div>
		</section>
	);
}
