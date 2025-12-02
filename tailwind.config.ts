import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                ppp: {
                    red: "#E61E2B",
                    dark: "#1a1a1a",
                    darker: "#0a0a0a",
                },
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-dark": "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f0f 100%)",
            },
            animation: {
                "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                "bounce-slow": "bounce 2s infinite",
            },
            boxShadow: {
                glow: "0 0 20px rgba(230, 30, 43, 0.5)",
                "glow-lg": "0 0 30px rgba(230, 30, 43, 0.7)",
            },
        },
    },
    plugins: [],
};

export default config;
