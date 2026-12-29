import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // Without them the build passes and the published site is a blank page, or its WhatsApp number is a false one.
  if (command === "build") {
    const env = loadEnv(mode, __dirname);
    for (const name of ["VITE_APPS_SCRIPT_URL", "VITE_WHATSAPP_NUMBER"]) {
      if (!env[name]) throw new Error(`${name} is not set: see .env.example`);
    }
  }
  return {
    plugins: [react(), tailwindcss(), viteSingleFile()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
  };
});
