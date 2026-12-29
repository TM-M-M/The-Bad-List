
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";
import path from "node:path";

export default defineConfig({
  base: "/The-Bad-List/",
  plugins: [
    tailwindcss(),
    tanstackStart({
      router: {
        basepath: "/The-Bad-List",
        routesDirectory: "../js/pages",
        generatedRouteTree: "routeTree.gen.ts",
      },
      prerender: {
        enabled: false,
        autoSubfolderIndex: true,
        autoStaticPathsDiscovery: true,
        crawlLinks: true,
        failOnError: true,
      },
      server: { entry: "server" },
    }),
  nitro(),
     react(),
  ],
  nitro: {
    baseURL: "/The-Bad-List/",
  },
  resolve: {
    alias: [
      { find: "@/assets", replacement: path.resolve(process.cwd(), "assets") },
      { find: "@/data", replacement: path.resolve(process.cwd(), "data") },
      { find: "@/components", replacement: path.resolve(process.cwd(), "js/components") },
      { find: "@/lib", replacement: path.resolve(process.cwd(), "js/lib") },
      { find: "@", replacement: path.resolve(process.cwd(), "src") },
    ],
  },
});
