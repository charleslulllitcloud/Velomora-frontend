/** @type {import('tailwindcss').Config} */
module.exports = {
content: [
"./src/**/*.{js,jsx,ts,tsx}",
],
theme: {
extend: {
colors: {
background: "#181112",
"accent-crimson": "#d41132",
"on-surface-bright": "#ffffff",
"on-surface-muted": "#b99da1",
"surface-card": "#1f0f0f",
"surface-nav": "#271c1d",
},
fontFamily: {
"headline-section": ["Spline Sans", "sans-serif"],
"headline-display": ["Spline Sans", "sans-serif"],
"body-sm": ["Noto Sans", "sans-serif"],
"body-md": ["Spline Sans", "sans-serif"],
"label-xs": ["Noto Sans", "sans-serif"],
"serif-quote": ["Playfair Display", "serif"],
},
},
},
plugins: [require("@tailwindcss/forms")],
};