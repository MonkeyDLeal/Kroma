<script lang="ts">
  import "./layout.css";
  import favicon from "#lib/assets/favicon.svg";
  import type { LayoutProps } from "./$types";
  import Sidebar from "#lib/components/sidebar.svelte";
  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="flex">
  <Sidebar />

  <div>
    {@render children()}
  </div>
</div>
