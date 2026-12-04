<script lang="ts">
  import TrackItem from "#lib/components/trackItem.svelte";
  import AlbumItem from "#lib/components/albumItem.svelte";
  import CardMusic from "#lib/components/cardMusic.svelte";
  import Icon from "@iconify/svelte";
  import type { PageProps } from "./$types";

  const propiedades: PageProps = $props();
</script>

<main class="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-8">

    <section>
      <div class="mb-4 flex items-end justify-between gap-4 font-Jakarta-sans">
        <h1 class="text-2xl font-bold text-white sm:text-3xl">Explora Nuevos Sonidos</h1>
        <a href="/" class="flex shrink-0 items-center gap-1 text-sm text-primary transition hover:text-secondary">
          Ver todos <Icon icon="akar-icons:arrow-right" />
        </a>
      </div>

      <div class="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {#each propiedades.data.albumes as musicCard}
          <CardMusic {...musicCard} />
        {/each}
      </div>
    </section>

    <div class="mt-10 flex flex-col gap-10 lg:flex-row">

      <section class="w-full lg:w-2/5">
        <div class="mb-4 flex items-end justify-between gap-3">
          <h3 class="font-Jakarta-sans text-xl font-bold text-white sm:text-2xl">
            Top Canciones
          </h3>
          <a href="/" class="shrink-0 text-sm text-primary transition hover:text-secondary">Actualizado hoy</a>
        </div>

        <div class="flex flex-col gap-1">
          {#each propiedades.data.tracklist as track}
            <TrackItem {...track} />
          {/each}
        </div>
      </section>

      <section class="w-full lg:w-3/5">
        <div class="mb-4 flex items-end justify-between gap-3">
          <h2 class="font-Jakarta-sans text-xl font-bold text-white sm:text-2xl">
            Álbumes Destacados
          </h2>
          <a href="/" class="shrink-0 text-sm text-primary transition hover:text-secondary">Ver más</a>
        </div>

        <div class="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          {#each propiedades.data.albumes as album}
            <AlbumItem {...album} />
          {/each}
        </div>
      </section>

    </div>
</main>
