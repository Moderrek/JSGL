import { defineConfig } from "vite";
import dts from "vite-plugin-dts";
import path from "path";

export default defineConfig({
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    build: {
        lib: {
            entry: "src/index.ts",
            // Global name for <script> tags (UMD build): window.JSGL
            name: "JSGL",
            formats: ["es", "cjs", "umd"],
            fileName: format => {
                // The package is "type": "module", so CommonJS needs the .cjs extension
                if (format === "cjs") return "jsgl.cjs";
                return `jsgl.${format}.js`;
            },
        },
        sourcemap: true,
        // Keep readable names (Vector2, Shape...) in the console, errors and stack traces.
        // Students read this output, and the library is small enough without minification.
        minify: false,
    },
    plugins: [dts({ insertTypesEntry: true })],
});
