<script lang="ts">
  import "./layout.css";
  import favicon from "#lib/assets/favicon.svg";
  import Sidebar from "#lib/components/sidebar.svelte";
  import MusicPlayer from "#lib/components/musicPlayer.svelte";
  import Icon from "@iconify/svelte";
  import type { LayoutProps } from "./$types";
  import { tracksState } from "#lib/state/tracks.svelte.ts";

  let { children, data }: LayoutProps = $props();

  let sidebarOpen = $state(false);

  $effect(() => {
    tracksState.list = data.tracklist
  })
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="flex min-h-screen bg-neutral">

  <Sidebar artistasList={data.artist} open={sidebarOpen} onclose={() => (sidebarOpen = false)} />

  <div class="flex min-w-0 flex-1 flex-col">

    <header class="sticky top-0 z-30 border-b border-white/5 bg-neutral/80 backdrop-blur-xl">
      <section class="flex items-center gap-2 px-4 py-3 sm:gap-4 sm:px-6">

        <button
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-gris-lavanda transition hover:bg-white/10 hover:text-white lg:hidden"
          onclick={() => (sidebarOpen = true)}
          aria-label="Abrir menú"
        >
          <Icon icon="mdi:menu" class="text-2xl" />
        </button>

        <div class="hidden shrink-0 items-center gap-2 text-white md:flex">
          <button class="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition hover:bg-primary" aria-label="Atrás">
            <Icon icon="ep:arrow-left" class="text-lg" />
          </button>
          <button class="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition hover:bg-primary" aria-label="Adelante">
            <Icon icon="ep:arrow-right" class="text-lg" />
          </button>
        </div>

        <form action="search" class="min-w-0 flex-1">
          <div class="relative">
            <Icon
              icon="mdi:magnify"
              class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg text-gris-muted"
            />
            <input
              type="text"
              name="q"
              class="w-full rounded-full border border-white/10 bg-surface-2 py-2.5 pl-10 pr-4 text-sm text-off-white placeholder:text-gris-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              placeholder="Busca canciones, artistas o álbumes..."
              aria-label="Buscar"
            />
          </div>
        </form>

        <div class="flex shrink-0 items-center gap-2">

          <button
            class="hidden h-10 w-10 items-center justify-center rounded-full text-gris-lavanda transition hover:bg-white/10 hover:text-white sm:flex"
            aria-label="Notificaciones"
          >
            <Icon icon="akar-icons:bell" class="text-xl" />
          </button>

          <div class="flex items-center gap-2 rounded-full border border-white/10 bg-surface-2 py-1.5 pl-1.5 pr-3">
            <div class="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
              <Icon icon="boxicons:user" class="text-xl" />
            </div>
            <div class="hidden flex-col leading-tight md:flex">
              <span class="text-xs font-semibold text-white">Victor Leal</span>
              <span class="text-[10px] font-bold uppercase tracking-wide text-secondary">Pro Member</span>
            </div>
          </div>

        </div>

      </section>
    </header>

    <div class="flex-1 pb-28 lg:pb-32">
      {@render children()}
    </div>

  </div>

  <MusicPlayer />
</div>
