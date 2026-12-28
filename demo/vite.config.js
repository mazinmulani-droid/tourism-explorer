import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Public demo of the component. It does not need the private hyperDart packages.
export default defineConfig({
  plugins: [react()],
  // ../src has no node_modules of its own on the server, so take these from demo/
  resolve: { dedupe: ["react", "react-dom", "@emotion/react", "@emotion/styled", "@mui/material", "@mui/icons-material"] },
  server: { fs: { allow: [".."] } }
});
