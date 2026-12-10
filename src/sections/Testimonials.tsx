import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { RECOMMENDATIONS_URL, testimonials } from "../data/testimonials";
import { Reveal } from "./motion";

// Featured recommendations first, then the rest in the order of the data file.
const ordered = [...testimonials.filter((t) => t.featured), ...testimonials.filter((t) => !t.featured)];

const initials = (name: string) =>
	name
		.split(" ")
		.map((p) => p[0])
		.slice(0, 2)
		.join("");

const tabId = (i: number) => `rec-tab-${i}`;
const panelId = "rec-panel";

export default function Testimonials() {
	const [index, setIndex] = useState(0);
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);

	if (ordered.length === 0) return null;
	const t = ordered[index];

	// Arrow keys move between names (WAI-ARIA tabs pattern).
	const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
		const keys: Record<string, number> = {
			ArrowDown: 1,
			ArrowRight: 1,
			ArrowUp: -1,
			ArrowLeft: -1,
		};
		let next = index;
		if (e.key in keys) next = (index + keys[e.key] + ordered.length) % ordered.length;
		else if (e.key === "Home") next = 0;
		else if (e.key === "End") next = ordered.length - 1;
		else return;
		e.preventDefault();
		setIndex(next);
		tabs.current[next]?.focus();
	};

	return (
		<section id="testimonials" className="section">
			<div className="container">
				<Reveal className="section-head">
					<p className="eyebrow">Testimonials</p>
					<h2>In their words.</h2>
					<p>Recommendations from managers, founders and teammates, as written on LinkedIn.</p>
				</Reveal>

				<Reveal className="recs">
					<div className="rec-tabs" role="tablist" aria-label="Recommendations" aria-orientation="vertical" onKeyDown={onKeyDown}>
						{ordered.map((r, i) => (
							<button
								key={r.name}
								ref={(el) => {
									tabs.current[i] = el;
								}}
								id={tabId(i)}
								type="button"
								role="tab"
								className="rec-tab"
								aria-selected={i === index}
								aria-controls={panelId}
								tabIndex={i === index ? 0 : -1}
								onClick={() => setIndex(i)}>
								{i === index && (
									<motion.span
										layoutId="rec-tab-bg"
										className="rec-tab-bg"
										transition={{ type: "spring", stiffness: 300, damping: 30 }}
									/>
								)}
								<span className="rec-tab-label">{r.name}</span>
							</button>
						))}
					</div>

					<div className="rec-panel" id={panelId} role="tabpanel" aria-labelledby={tabId(index)}>
						<AnimatePresence mode="wait" initial={false}>
							<motion.figure
								key={t.name}
								className="rec"
								initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
								animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
								exit={{ opacity: 0, y: -8, filter: "blur(4px)", transition: { duration: 0.15 } }}
								transition={{ type: "spring", stiffness: 140, damping: 22 }}>
								<blockquote className="rec-quote">
									{t.quote.split(/\n\s*\n/).map((para, i) => (
										<p key={i}>{para}</p>
									))}
								</blockquote>
								<figcaption className="rec-by">
									{t.photo ? (
										<img className="quote-avatar" src={t.photo} alt="" width={48} height={48} />
									) : (
										<span className="quote-avatar" aria-hidden="true">
											{initials(t.name)}
										</span>
									)}
									<span>
										<span className="quote-name">{t.name}</span>
										<span className="quote-role">{t.role}</span>
										<span className="quote-meta">
											{t.relation} · {t.date}
										</span>
									</span>
								</figcaption>
							</motion.figure>
						</AnimatePresence>
					</div>
				</Reveal>

				<a className="text-link rec-source" href={RECOMMENDATIONS_URL} target="_blank" rel="noopener noreferrer">
					See them on LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
				</a>
			</div>
		</section>
	);
}
