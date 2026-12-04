<script lang="ts">
    import Icon from "@iconify/svelte";
    import type { Track } from "#lib/types/track.ts";
    import { tracksState } from "#lib/state/track.svelte.ts";

    const propiedades: Track = $props()

    const estaSonando = $derived(tracksState.current?.id == propiedades.id)

    const reproducir = () => {
        tracksState.current = propiedades
    }
    

</script>
<div>
    <button onclick={reproducir} class="w-full">
        <div class={`group flex justify-between items-center hover:bg-primary 
        rounded-lg px-1 py-2 font-Jakarta-sans ${estaSonando ? 'bg-primary' : 'bg-transparent'}`}>
            <div class="flex items-center gap-2 ">
                <img src="{propiedades.album.thumbnail}" alt="" class="w-11 h-11 rounded-lg">
                <div class="flex flex-col">
                    <span class="text-white font-semibold">{propiedades.title}</span>
                    <span class={` group-hover:text-white text-sm ${estaSonando ? 'text-white' : 'text-muted-raspberry'}`}>{propiedades.artist.name}</span>
                </div>
            </div>
            <div class={`flex items-center gap-2 pl-4 font-Jakarta-sans group-hover:text-white font-semibold ${estaSonando ? 'text-white' : 'text-muted-raspberry'}`}>
                <span>2:28</span>
                <span><Icon icon="akar-icons:heart" /></span>
                <span><Icon icon="akar-icons:circle-plus" /></span>
            </div>
        </div>
    </button>
</div>