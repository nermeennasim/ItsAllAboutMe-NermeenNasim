import { motion } from "framer-motion";
import type { ReactNode } from "react";

// One spring for the whole site (DESIGN.md: stiffness 100, damping 20).
export const spring = { type: "spring", stiffness: 100, damping: 20 } as const;

interface RevealProps {
	children: ReactNode;
	delay?: number;
	className?: string;
}

// Fade up 24px with a short blur, once, when the block scrolls into view.
export function Reveal({ children, delay = 0, className }: RevealProps) {
	return (
		<motion.div
			className={className}
			initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
			whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
			viewport={{ once: true, margin: "0px 0px -8% 0px" }}
			transition={{ ...spring, delay }}>
			{children}
		</motion.div>
	);
}
