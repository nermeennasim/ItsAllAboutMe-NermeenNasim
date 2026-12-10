import { EMAIL, GITHUB, LINKEDIN, MEDIUM } from "../data/profile";

export default function Footer() {
	return (
		<footer className="footer" data-nav-dark>
			<div className="container">
				<span>© {new Date().getFullYear()} Nermeen Nasim</span>
				<span style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
					<a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
						LinkedIn
					</a>
					<a href={GITHUB} target="_blank" rel="noopener noreferrer">
						GitHub
					</a>
					<a href={MEDIUM} target="_blank" rel="noopener noreferrer">
						Medium
					</a>
					<a href={`mailto:${EMAIL}`}>Email</a>
				</span>
			</div>
		</footer>
	);
}
