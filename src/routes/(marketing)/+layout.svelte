<script lang="ts">
  import { WebsiteName } from "./../../config"
  import "../../app.css"
  import type { Snippet } from "svelte"

  let { children }: { children: Snippet } = $props()
</script>

<div class="navbar bg-base-100 container mx-auto">
  <div class="flex-1">
    <a class="btn btn-ghost normal-case text-xl" href="/">{WebsiteName}</a>
  </div>
  <div class="flex-none">
    <ul class="menu menu-horizontal px-1 hidden sm:flex font-bold text-lg">
      <li class="md:mx-4">
        <button
          class="border border-primary"
          data-cal-link="enikeev/15min"
          data-cal-namespace="15min"
          >Book a call <span class="text-sm opacity-70">(free)</span></button
        >
      </li>
    </ul>
    <div class="dropdown dropdown-end sm:hidden">
      <!-- svelte-ignore a11y_label_has_associated_control -->
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <label tabindex="0" class="btn btn-ghost btn-circle">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          ><path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h7"
          /></svg
        >
      </label>
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <ul
        tabindex="0"
        class="menu menu-lg dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 font-bold"
      >
        <li>
          <button
            class="border border-primary"
            data-cal-link="enikeev/15min"
            data-cal-namespace="15min">Book a call</button
          >
        </li>
      </ul>
    </div>
  </div>
</div>

<div class="">
  {@render children()}
</div>
