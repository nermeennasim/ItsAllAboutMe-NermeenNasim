import LogoLoop from "../components/bits/LogoLoop";
import { companies, industries } from "../data/profile";

const logos = companies.map((name) => ({
	node: <span className="wordmark">{name}</span>,
	title: name,
}));

export default function LogoStrip() {
	return (
		<section className="strip" aria-label="Where I've worked" data-nav-dark>
			<p className="strip-label">Shipped across {industries.join(" · ")}</p>
			<LogoLoop
				logos={logos}
				speed={40}
				direction="left"
				logoHeight={32}
				gap={56}
				pauseOnHover
				fadeOut
				ariaLabel="Companies and programs"
			/>
			<div className="strip-fade" aria-hidden="true" />
		</section>
	);
}
