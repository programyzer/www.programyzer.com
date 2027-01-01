import adapter from "@sveltejs/adapter-static"
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte"

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    // Cloudflare Pages serves this directory. The 404.html fallback makes
    // unknown URLs return 404 instead of the homepage.
    adapter: adapter({
      pages: ".svelte-kit/cloudflare",
      fallback: "404.html",
    }),
    // allow up to 150kb of style to be inlined with the HTML
    // Faster FCP (First Contentful Paint) by reducing the number of requests
    inlineStyleThreshold: 150000,
  },
  preprocess: vitePreprocess(),
}

export default config
