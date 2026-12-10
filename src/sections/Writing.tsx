import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MEDIUM, articles } from "../data/profile";
import { Reveal } from "./motion";

const filters = ["All", "Technical", "Architecture", "Career", "Personal Development"] as const;

export default function Writing() {
	const [filter, setFilter] = useState<(typeof filters)[number]>("All");
	const shown = articles.filter((a) => filter === "All" || a.category === filter);

	return (
		<section id="writing" className="section">
			<div className="container">
				<Reveal className="section-head">
					<p className="eyebrow">Writing</p>
					<h2>Notes from building.</h2>
					<p>On Medium: engineering, architecture, and the habits that keep the work going.</p>
				</Reveal>

				<div className="filters" role="group" aria-label="Filter articles">
					{filters.map((f) => (
						<button key={f} type="button" className="filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>
							{f}
						</button>
					))}
				</div>

				<motion.ul className="articles" layout>
					<AnimatePresence mode="popLayout" initial={false}>
						{shown.map((a) => (
							<motion.li
								key={a.href}
								layout
								initial={{ opacity: 0, y: 12 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, transition: { duration: 0.12 } }}
								transition={{ type: "spring", stiffness: 140, damping: 22 }}>
								<a className="article" href={a.href} target="_blank" rel="noopener noreferrer">
									<span className="article-title">{a.title}</span>
									<ArrowUpRight className="more-arrow" size={18} aria-hidden="true" />
									<span className="article-meta">
										{a.category} · {a.readTime} read
									</span>
								</a>
							</motion.li>
						))}
					</AnimatePresence>
				</motion.ul>

				<a className="text-link writing-more" href={MEDIUM} target="_blank" rel="noopener noreferrer">
					All articles on Medium <ArrowUpRight size={16} aria-hidden="true" />
				</a>
			</div>
		</section>
	);
}
