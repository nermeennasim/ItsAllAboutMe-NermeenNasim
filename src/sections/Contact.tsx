import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { EMAIL, GITHUB, LINKEDIN, PHONE } from "../data/profile";
import { Reveal } from "./motion";

export default function Contact() {
	const [copied, setCopied] = useState(false);

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			window.location.href = `mailto:${EMAIL}`;
		}
	};

	return (
		<section id="contact" className="section contact" data-nav-dark>
			<div className="container contact-grid">
				<Reveal>
					<p className="eyebrow" style={{ color: "var(--on-night-2)" }}>
						Contact
					</p>
					<h2 style={{ marginTop: "1rem" }}>Let's build something that ships.</h2>
					<p className="lead">
						Hiring for a founding or senior AI engineer, or need a secure SaaS built from zero? Email or call me.
					</p>
				</Reveal>

				<Reveal delay={0.08}>
					<div className="contact-card">
						<div className="contact-row">
							<span className="contact-label">
								<Mail size={16} aria-hidden="true" /> Email
							</span>
							<div className="email-line">
								<a className="email-big" href={`mailto:${EMAIL}`}>
									{EMAIL}
								</a>
								<button type="button" className="icon-btn" onClick={copyEmail} aria-label="Copy email address">
									{copied ? <Check size={18} /> : <Copy size={18} />}
								</button>
								<span className="sr-only" aria-live="polite">
									{copied ? "Email address copied" : ""}
								</span>
							</div>
						</div>
						<div className="contact-row">
							<span className="contact-label">
								<Phone size={16} aria-hidden="true" /> Phone
							</span>
							<a className="email-big" href={`tel:${PHONE.tel}`}>
								{PHONE.display}
							</a>
						</div>
						<div className="contact-links">
							<a className="text-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
								LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
							</a>
							<a className="text-link" href={GITHUB} target="_blank" rel="noopener noreferrer">
								GitHub <ArrowUpRight size={16} aria-hidden="true" />
							</a>
						</div>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
