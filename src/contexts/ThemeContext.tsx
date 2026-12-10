import React, { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

// Theme configuration for portfolio
// Palette: slate neutrals + indigo (primary) + teal (secondary).
// Every text/background pair below meets WCAG AA (4.5:1) in its mode.
const themeConfig = {
	light: {
		primary: "#4F46E5", // indigo-600 (6.3:1 on white)
		secondary: "#0F766E", // teal-700 (5.5:1 on white)
		background: "#F8FAFC", // slate-50
		surface: "#FFFFFF",
		surfaceLight: "#F1F5F9", // slate-100
		text: "#0F172A", // slate-900
		textSecondary: "#475569", // slate-600 (7.6:1)
		border: "#E2E8F0", // slate-200
		borderLight: "#F1F5F9",
		accent: "#0D9488", // teal-600 (decorative / icons)
		accentLight: "#CCFBF1", // teal-100
		tertiary: "#7C3AED", // violet-600
		tertiaryLight: "#EDE9FE",
		primaryLight: "#E0E7FF", // indigo-100
		secondaryLight: "#CCFBF1",
		success: "#059669",
		warning: "#B45309",
		error: "#DC2626",
		inputBg: "#FFFFFF",
		inputBgLight: "#F8FAFC",
		inputBorder: "#CBD5E1", // slate-300
		lightShade1: "rgba(79, 70, 229, 0.12)",
		lightShade2: "rgba(13, 148, 136, 0.12)",
		lightShade3: "rgba(79, 70, 229, 0.06)",
		lightShade4: "rgba(15, 23, 42, 0.04)",
	},
	dark: {
		primary: "#818CF8", // indigo-400 (6.6:1 on bg)
		secondary: "#2DD4BF", // teal-400
		background: "#0B1120",
		surface: "#131C31",
		surfaceLight: "#1E293B", // slate-800
		text: "#F1F5F9", // slate-100
		textSecondary: "#94A3B8", // slate-400 (7.4:1)
		border: "#243049",
		borderLight: "#334155",
		accent: "#5EEAD4", // teal-300
		accentLight: "rgba(45, 212, 191, 0.15)",
		tertiary: "#A78BFA", // violet-400
		tertiaryLight: "rgba(167, 139, 250, 0.15)",
		primaryLight: "rgba(129, 140, 248, 0.15)",
		secondaryLight: "rgba(45, 212, 191, 0.15)",
		success: "#34D399",
		warning: "#FBBF24",
		error: "#F87171",
		inputBg: "#0F172A",
		inputBgLight: "#131C31",
		inputBorder: "#334155",
		lightShade1: "rgba(129, 140, 248, 0.18)",
		lightShade2: "rgba(45, 212, 191, 0.18)",
		lightShade3: "rgba(129, 140, 248, 0.08)",
		lightShade4: "rgba(241, 245, 249, 0.04)",
	},
} as const;

// Theme type definitions
export type Theme = { [K in keyof typeof themeConfig.dark]: string };
export type ThemeMode = "light" | "dark";

export interface ThemeContextType {
	theme: Theme;
	themeMode: ThemeMode;
	isDark: boolean;
	toggleTheme: () => void;
	setThemeMode: (mode: ThemeMode) => void;
}

// Create context
export const ThemeContext = createContext<ThemeContextType | undefined>(
	undefined
);

// Theme provider component
export interface ThemeProviderProps {
	children: ReactNode;
	defaultTheme?: ThemeMode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
	children,
	defaultTheme = "light",
}) => {
	const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
		// Check localStorage first, then default to light theme
		if (typeof window !== "undefined") {
			const fromUrl = new URLSearchParams(window.location.search).get("theme");
			if (fromUrl === "light" || fromUrl === "dark") return fromUrl;
			const savedTheme = localStorage.getItem("portfolio-theme") as ThemeMode;
			return savedTheme || defaultTheme;
		}
		return defaultTheme;
	});

	// Get current theme object
	const theme = themeConfig[themeMode];
	const isDark = themeMode === "dark";

	// Persist theme to localStorage and apply CSS custom properties
	useEffect(() => {
		localStorage.setItem("portfolio-theme", themeMode);

		// Apply theme to document root for CSS custom properties
		const root = document.documentElement;

		// Set CSS custom properties for the current theme
		root.style.setProperty("--color-primary", theme.primary);
		root.style.setProperty("--color-secondary", theme.secondary);
		root.style.setProperty("--color-background", theme.background);
		root.style.setProperty("--color-surface", theme.surface);
		root.style.setProperty("--color-text", theme.text);
		root.style.setProperty("--color-text-secondary", theme.textSecondary);
		root.style.setProperty("--color-border", theme.border);
		root.style.setProperty("--color-accent", theme.accent);
		root.style.setProperty("--color-success", theme.success);
		root.style.setProperty("--color-warning", theme.warning);
		root.style.setProperty("--color-error", theme.error);

		// Add theme class to body for conditional styling
		document.body.className = document.body.className.replace(/theme-\w+/g, "");
		document.body.classList.add(`theme-${themeMode}`);

		// Drives the CSS tokens in styles/site.css
		root.dataset.theme = themeMode;
		const meta = document.querySelector('meta[name="theme-color"]');
		if (meta) meta.setAttribute("content", themeMode === "dark" ? "#16121F" : "#F6F3FA");
	}, [themeMode, theme]);

	const toggleTheme = () => {
		setThemeModeState((prev) => (prev === "light" ? "dark" : "light"));
	};

	const setThemeMode = (mode: ThemeMode) => {
		setThemeModeState(mode);
	};

	const value: ThemeContextType = {
		theme,
		themeMode,
		isDark,
		toggleTheme,
		setThemeMode,
	};

	return (
		<ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
	);
};

// Utility hook for component styling
export const useThemeStyles = () => {
	const context = React.useContext(ThemeContext);
	if (!context) {
		throw new Error("useThemeStyles must be used within a ThemeProvider");
	}

	const { theme, isDark } = context;

	return {
		// Common style patterns
		card: {
			backgroundColor: theme.surface,
			border: `1px solid ${theme.border}`,
			borderRadius: "12px",
			boxShadow: isDark
				? "0 4px 6px rgba(0, 0, 0, 0.3)"
				: "0 4px 6px rgba(0, 0, 0, 0.1)",
		},
		button: {
			primary: {
				backgroundColor: theme.primary,
				color: isDark ? theme.background : "#ffffff",
				border: "none",
				borderRadius: "8px",
				padding: "12px 24px",
				fontWeight: 600,
				cursor: "pointer",
				transition: "all 0.3s ease",
			},
			secondary: {
				backgroundColor: "transparent",
				color: theme.secondary,
				border: `2px solid ${theme.secondary}`,
				borderRadius: "8px",
				padding: "10px 22px",
				fontWeight: 600,
				cursor: "pointer",
				transition: "all 0.3s ease",
			},
		},
		text: {
			primary: { color: theme.text },
			secondary: { color: theme.textSecondary },
			accent: { color: theme.accent },
		},
		background: {
			main: { backgroundColor: theme.background },
			surface: { backgroundColor: theme.surface },
		},
		theme,
		isDark,
	};
};

export { themeConfig };
