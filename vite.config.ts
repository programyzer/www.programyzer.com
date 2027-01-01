import adapter from "@sveltejs/adapter-static"
import { sveltekit } from "@sveltejs/kit/vite"
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [
    sveltekit({
      // Cloudflare Pages serves this directory. The 404.html fallback makes
      // unknown URLs return 404 instead of the homepage.
      adapter: adapter({
        pages: ".svelte-kit/cloudflare",
        fallback: "404.html",
      }),
      // allow up to 150kb of style to be inlined with the HTML
      // Faster FCP (First Contentful Paint) by reducing the number of requests
      inlineStyleThreshold: 150000,
      preprocess: vitePreprocess(),
    }),
  ],
  test: {
    include: ["src/**/*.{test,spec}.{js,ts}"],
    globals: true, /// allows to skip import of test functions like `describe`, `it`, `expect`, etc.
  },
})
