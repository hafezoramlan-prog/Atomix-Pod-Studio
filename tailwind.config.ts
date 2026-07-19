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
        void: "#0A0C0F",
        panel: "#12151A",
        raised: "#171C22",
        line: "#232830",
        linebright: "#333B46",
        mist: "#E7EAED",
        dim: "#7A8390",
        cyan: "#4FE3D0",
        amber: "#F2A93B",
        ok: "#4ADE80",
        danger: "#F2545B",
      },
      fontFamily: {
        display: ["var(--font-jbm)", "'SFMono-Regular'", "monospace"],
        body: ["var(--font-plex)", "-apple-system", "Roboto", "sans-serif"],
        mono: ["var(--font-jbm)", "'SFMono-Regular'", "Menlo", "monospace"],
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(rgba(79,227,208,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(79,227,208,0.07) 1px, transparent 1px)",
        scanline:
          "linear-gradient(180deg, transparent 0%, rgba(79,227,208,0.05) 50%, transparent 100%)",
      },
      backgroundSize: {
        grid: "22px 22px",
      },
      boxShadow: {
        glow: "0 0 16px rgba(79,227,208,0.35)",
        glowsm: "0 0 8px rgba(79,227,208,0.4)",
      },
    },
  },
  plugins: [],
};
export default config;
