// @ts-ignore -- reend-components ships no types for this subpath
import reendPreset from "reend-components/tailwind";

export default {
  presets: [reendPreset],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
    "./node_modules/reend-components/dist/**/*.{js,mjs}",
  ],
};