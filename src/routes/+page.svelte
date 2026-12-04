<script lang="ts">
  import TrackItem from "#lib/components/trackItem.svelte";
  import AlbumItem from "#lib/components/albumItem.svelte";
  import CardMusic from "#lib/components/cardMusic.svelte";
  import Icon from "@iconify/svelte";
  import type { PageProps } from "./$types";

  const propiedades: PageProps = $props();
</script>

<main class="px-4 bg-neutral">

    <div>
      <div class="flex justify-between font-Jakarta-sans pb-4">
        <h1 class="text-white text-3xl font-bold">Explora Nuevos Sonidos</h1>
        <span class="text-primary flex items-center gap-1 text-sm">Ver todos <Icon icon="akar-icons:arrow-right" /></span>
      </div>

      <div class="flex gap-3 justify-start overflow-scroll pb-5">
        {#each propiedades.data.albumes as musicCard}
        <CardMusic 
          {...musicCard}
        />
        {/each}
      </div>
    </div>

  <div class="flex gap-10 w-full">    
    <div class="w-2/5">
      <div class="flex items-end justify-between">
        <h3 class="font-Jakarta-sans text-2xl text-white font-bold">
          Top Canciones
        </h3>
        <a href="/" class="text-primary">Actualizado hoy</a>
      </div>
      {#each propiedades.data.tracklist as track}
        <TrackItem {...track} />
      {/each}
    </div>

    <div class="w-3/5">
      <div class="font-Jakarta-sans flex justify-between items-end">
        <h2 class="font-Jakarta-sans text-2xl text-white font-bold">
          Álbumes Destacados
        </h2>
        <a href="/" class="text-primary">Ver mas</a>
      </div>

      <div class="grid grid-cols-2 gap-x-4 gap-y-5">
        {#each propiedades.data.albumes as album}
          <AlbumItem {...album} />
        {/each}
      </div>
    </div>

  </div>
</main>
