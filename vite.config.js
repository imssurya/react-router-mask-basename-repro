import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Serve the app under /app so the router basename matches the dev server.
export default defineConfig({ base: "/app/", plugins: [react()] });
