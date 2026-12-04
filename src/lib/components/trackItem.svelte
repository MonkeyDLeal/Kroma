<script lang="ts">
    import Icon from "@iconify/svelte";
    import type { Track } from "#lib/types/track.ts";

    const propiedades: Track = $props()

    

</script>

<div class="group flex justify-between items-center bg-transparent hover:bg-primary 
rounded-lg px-1 py-2 font-Jakarta-sans ">
    <div class="flex items-center gap-2 ">
        <img src="{propiedades.album.thumbnail}" alt="" class="w-11 h-11 rounded-lg">
        <div class="flex flex-col">
            <span class="text-white font-semibold">{propiedades.title}</span>
            <span class="text-muted-raspberry group-hover:text-white text-sm">{propiedades.artist.name}</span>
        </div>
    </div>
    <div class="flex items-center gap-2 pl-4 font-Jakarta-sans text-muted-raspberry group-hover:text-white font-semibold">
        <span>2:28</span>
        <span><Icon icon="akar-icons:heart" /></span>
        <span><Icon icon="akar-icons:circle-plus" /></span>
    </div>
</div>