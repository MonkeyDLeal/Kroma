<script lang="ts">
    import imgItem from "#lib/assets/images.jpg"
    import Icon from "@iconify/svelte";
    import type { Track } from "#lib/types/track.ts";

    const propiedades: Track = $props()

</script>

<div class="flex items-center w-full">
    <div class="flex">
        <img src="{propiedades.album.thumbnail}" alt="" class="h-32 w-32">
        <div class="flex flex-col">
            <span>{propiedades.title}</span>
            <span>{propiedades.artist.name}</span>
        </div>
    </div>
    <div class="flex items-center">
        <span>2:28</span>
        <span><Icon icon="akar-icons:heart" /></span>
        <span><Icon icon="akar-icons:circle-plus" /></span>
        <span></span>
    </div>
</div>