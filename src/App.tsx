import "./styles/site.css";
import "./styles/palettes.css";
import "lenis/dist/lenis.css";

import { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./contexts/ThemeContext";
import { useTheme } from "./hooks/useTheme";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import LogoStrip from "./sections/LogoStrip";
import Work from "./sections/Work";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Testimonials from "./sections/Testimonials";
import Writing from "./sections/Writing";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

// Smooth scrolling, off for people who ask for reduced motion.
function useSmoothScroll() {
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -24 }, autoRaf: true });
		return () => lenis.destroy();
	}, []);
}

const AppContent = () => {
	const { toggleTheme, themeMode } = useTheme();
	useSmoothScroll();

	return (
		<MotionConfig reducedMotion="user">
			<a className="skip-link" href="#work">
				Skip to content
			</a>
			<Navbar themeMode={themeMode} toggleTheme={toggleTheme} />
			<main>
				<Hero />
				<LogoStrip />
				<Work />
				<Experience />
				<Skills themeMode={themeMode} />
				<Testimonials />
				<Writing />
				<Contact />
			</main>
			<Footer />
		</MotionConfig>
	);
};

function App() {
	return (
		<ThemeProvider defaultTheme="light">
			<AppContent />
		</ThemeProvider>
	);
}

export default App;
