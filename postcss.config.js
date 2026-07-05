import { fileURLToPath } from 'node:url'

// Absolute path so Tailwind finds this project's config even when the dev
// server process is launched with a cwd outside this folder.
const configPath = fileURLToPath(new URL('./tailwind.config.js', import.meta.url))

export default {
  plugins: {
    tailwindcss: { config: configPath },
    autoprefixer: {},
  },
}
