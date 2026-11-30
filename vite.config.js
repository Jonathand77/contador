import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000, open: true },
  // Se mantiene la carpeta "build" como en Create React App para no romper el despliegue
  build: { outDir: "build" },
});
