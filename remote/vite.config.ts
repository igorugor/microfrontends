import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig({
    base: "http://localhost:3001/",
    plugins: [
        react(),
        federation({
            name: "mf_remote",
            manifest: {
                fileName: "manifest.json",
            },
            filename: "remoteEntry.js",
            exposes: {
                "./Button": "./src/components/Button/Button.tsx",
            },
            shared: {
                react: {
                    singleton: true,
                },
                "react/": {
                    singleton: true,
                },
                "react-dom": {
                    singleton: true,
                },
            },
        }),
    ],
    server: {
        port: 3001,
        origin: "http://localhost:3001",
    },
});
