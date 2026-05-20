import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    strictPort: false,
  },
  esbuild: {
    // Let .js files contain JSX too — convenient if you ever inline a component.
    loader: "jsx",
    include: /src\/.*\.(jsx?|tsx?)$/,
  },
});
