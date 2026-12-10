import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { RESUME_URL } from "../data/profile";

const links = [
	{ id: "work", label: "Work" },
	{ id: "experience", label: "Experience" },
	{ id: "skills", label: "Skills" },
	{ id: "testimonials", label: "Testimonials" },
	{ id: "writing", label: "Writing" },
	{ id: "contact", label: "Contact" },
];

interface NavbarProps {
	themeMode: "light" | "dark";
	toggleTheme: () => void;
}

export default function Navbar({ themeMode, toggleTheme }: NavbarProps) {
	const [active, setActive] = useState("");
	const [onDark, setOnDark] = useState(true);
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);

	// Which section is under the nav: decides the active dot and the light/dark pill.
	useEffect(() => {
		const update = () => {
			const y = 40; // vertical middle of the pill
			const bands = document.querySelectorAll("[data-nav-dark]");
			setOnDark(
				Array.from(bands).some((el) => {
					const r = el.getBoundingClientRect();
					return r.top <= y && r.bottom >= y;
				})
			);
			setScrolled(window.scrollY > 8);

			let current = "";
			for (const { id } of links) {
				const el = document.getElementById(id);
				if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
			}
			setActive(current);
		};
		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, []);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	const isDark = themeMode === "dark";

	return (
		<>
			<div className="nav-wrap">
				<nav
					className={`nav${onDark && !open ? " is-on-dark" : ""}${scrolled ? " is-scrolled" : ""}`}
					aria-label="Main">
					<a className="nav-brand" href="#top">
						<span className="nav-mark" aria-hidden="true">
							N
						</span>
						Nermeen Nasim
					</a>
					<ul className="nav-links">
						{links.map((l) => (
							<li key={l.id}>
								<a href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined}>
									{l.label}
								</a>
							</li>
						))}
					</ul>
					<div className="nav-actions">
						<button
							type="button"
							className="icon-btn"
							onClick={toggleTheme}
							aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}>
							{isDark ? <Sun size={18} /> : <Moon size={18} />}
						</button>
						<a className="btn btn-primary btn-sm" href={RESUME_URL} download>
							Resume
						</a>
						<button
							type="button"
							className="icon-btn nav-menu-btn"
							onClick={() => setOpen((o) => !o)}
							aria-expanded={open}
							aria-controls="mobile-menu"
							aria-label={open ? "Close menu" : "Open menu"}>
							{open ? <X size={20} /> : <Menu size={20} />}
						</button>
					</div>
				</nav>
			</div>
			<AnimatePresence>
				{open && (
					<motion.div
						id="mobile-menu"
						className="mobile-sheet"
						initial={{ opacity: 0, y: -8, scale: 0.98 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.15 } }}
						transition={{ type: "spring", stiffness: 260, damping: 26 }}>
						{links.map((l) => (
							<a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}>
								{l.label}
							</a>
						))}
						<a href={RESUME_URL} download onClick={() => setOpen(false)}>
							Download resume
						</a>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
