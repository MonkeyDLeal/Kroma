<script lang="ts">
import type { Track } from "#lib/types/track.ts";

const cardPropiedades : Track = $props()

</script>

<div class="group w-36 shrink-0 snap-start overflow-hidden rounded-xl border border-white/5 bg-surface p-2 transition hover:border-primary/40 hover:bg-primary sm:w-40">
    <div class="aspect-square w-full overflow-hidden rounded-lg">
        <img
            src={cardPropiedades.artist.image}
            alt={cardPropiedades.title}
            class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        >
    </div>
    <div class="mt-2 flex min-w-0 flex-col px-1">
        <h3 class="truncate font-Jakarta-sans text-sm font-bold text-white sm:text-base">{cardPropiedades.title}</h3>
        <span class="truncate font-Jakarta-sans text-xs text-gris-lavanda transition group-hover:text-white sm:text-sm">{cardPropiedades.artist.name}</span>
    </div>
</div>
