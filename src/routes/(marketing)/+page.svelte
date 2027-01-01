<script lang="ts">
  import {
    WebsiteName,
    WebsiteBaseUrl,
    WebsiteDescription,
  } from "./../../config"

  const ldJson = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: WebsiteName,
    url: WebsiteBaseUrl,
  }
  const jsonldScript = `<script type="application/ld+json">${
    JSON.stringify(ldJson) + "<"
  }/script>`
</script>

<svelte:head>
  <title>{WebsiteName}</title>
  <meta name="description" content={WebsiteDescription} />
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  {@html jsonldScript}
</svelte:head>

<div class="hero min-h-[60vh]">
  <div class="hero-content text-center py-12">
    <div class="max-w-xl">
      <div
        class="text-xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-3 md:mb-7 pb-1"
      >
        What we do
      </div>

      <div
        class="text-4xl md:text-6xl font-bold px-2"
        style="line-height: 1.2;"
      >
        <span>Pushing the</span>
        <span
          class="underline decoration-secondary decoration-4 md:decoration-[6px]"
          >limits</span
        >
      </div>
      <div class="mt-6 md:mt-10 text-sm md:text-lg">
        Share your problem with us
      </div>
      <div class="mt-6 md:mt-2">
        <button
          data-cal-link="enikeev/15min"
          data-cal-namespace="15min"
          class="btn btn-outline btn-primary btn-sm px-6 mt-3 mx-2"
          >Book a call<span class="text-sm opacity-70">(free)</span>
        </button>
      </div>
    </div>
  </div>
</div>
