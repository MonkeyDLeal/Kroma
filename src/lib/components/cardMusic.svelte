<script lang="ts">
import type { Track } from "#lib/types/track.ts";

const cardPropiedades : Track = $props()

</script>

<div class="group bg-blue-night border-r border-white/5 hover:bg-primary shadow-md hover:shadow-primary py-2 rounded-lg w-36 shrink-0 overflow-hidden">
    <div class="px-2">
        <img src="{cardPropiedades.artist.image}" alt="" class="w-full h-25 rounded-lg object-cover">
    </div>
    <div class="px-2 flex flex-col min-w-0 mt-2">
        <h3 class="text-white text-base font-bold truncate">{cardPropiedades.title}</h3>
        <span class="text-primary group-hover:text-white text-sm">{cardPropiedades.artist.name}</span>
    </div>
</div>