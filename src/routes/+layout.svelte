<script lang="ts">
  import "./layout.css";
  import favicon from "#lib/assets/favicon.svg";
  import Sidebar from "#lib/components/sidebar.svelte";
  import MusicPlayer from "#lib/components/musicPlayer.svelte";
  import Icon from "@iconify/svelte";
  import type { LayoutProps } from "./$types";
  
  let { children, data }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="flex bg-neutral flex-1 min-h-0 overflow-y-auto">

  <Sidebar artistasList={data.artist} />

  <div class="w-full">
    <!--Navbar-->

    <section class="flex justify-between items-center py-3 px-4">
      <div class="flex gap-2 pr-5 text-primary text-3xl">
        <Icon
          icon="ep:arrow-left"
          class="p-1 bg-primary rounded-full text-white hover:bg-tertiary"
        />
        <Icon
          icon="ep:arrow-right"
          class="p-1 bg-primary rounded-full text-white hover:bg-tertiary"
        />
      </div>

      <div class="w-full">
        <form action="search">
          <input
            type="text"
            class="placeholder:text-primary bg-rose-100 opacity-75 rounded-full p-1 w-130 text-tertiary"
            placeholder="Escribe para buscar canciones, artistas o álbumes..."
          />
        </form>
      </div>

      <div class="flex gap-2">
        <div class="flex items-center">
          <Icon icon="akar-icons:bell" class="text-primary text-3xl" />
        </div>

        <div
          class="flex items-center min-w-max bg-blue-night border-r border-white/5 rounded-4xl px-4 py-2"
        >
          <Icon icon="boxicons:user" class="text-primary text-4xl" />
          <div class="flex flex-col">
            <span class="text-white font-semibold">Victor Leal</span>
            <span class="uppercase text-primary font-bold">Pro Member</span>
          </div>
        </div>
      </div>
    </section>

    {@render children()}

  </div>
  <MusicPlayer />
</div>
