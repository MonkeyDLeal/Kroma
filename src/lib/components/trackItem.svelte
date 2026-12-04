<script module lang="ts">
    const duracionCache = new Map<string, number>()

    const formatearDuracion = (segundos: number) => {
        const min = Math.floor(segundos / 60)
        const seg = Math.floor(segundos % 60)
        return `${min}:${seg.toString().padStart(2, "0")}`
    }
</script>

<script lang="ts">
    import Icon from "@iconify/svelte";
    import type { Track } from "#lib/types/track.ts";
    import { tracksState } from "#lib/state/tracks.svelte.ts";

    const propiedades: Track = $props()

    const estaSonando = $derived(tracksState.current?.id == propiedades.id)

    let duracion = $state<number | null>(null)

    const reproducir = () => {
        tracksState.current = propiedades
    }

    $effect(() => {
        const url = propiedades.audio
        if (!url) return

        const cache = duracionCache.get(url)
        if (cache !== undefined) {
            duracion = cache
            return
        }

        const audio = new Audio()
        audio.preload = "metadata"

        const alCargar = () => {
            if (Number.isFinite(audio.duration)) {
                duracion = audio.duration
                duracionCache.set(url, audio.duration)
            }
            audio.removeEventListener("loadedmetadata", alCargar)
        }

        audio.addEventListener("loadedmetadata", alCargar)
        audio.src = url

        return () => {
            audio.removeEventListener("loadedmetadata", alCargar)
            audio.src = ""
        }
    })
</script>

<div>
    <button onclick={reproducir} class="w-full">
       <div class={`group flex items-center justify-between gap-2 rounded-lg px-2 py-2 font-Jakarta-sans transition ${estaSonando ? 'bg-primary' : 'hover:bg-white/5'}`}>
           <div class="flex min-w-0 items-center gap-2.5">
               <img src={propiedades.album.thumbnail} alt="" class="h-11 w-11 shrink-0 rounded-lg object-cover">
               <div class="flex min-w-0 flex-col text-left">
                   <span class="truncate font-semibold text-white">{propiedades.title}</span>
                   <span class={`truncate text-sm ${estaSonando ? 'text-white/80' : 'text-gris-lavanda'} transition group-hover:text-white`}>{propiedades.artist.name}</span>
               </div>
           </div>
           <div class={`flex shrink-0 items-center gap-2 pl-2 font-Jakarta-sans font-semibold ${estaSonando ? 'text-white' : 'text-gris-muted'} transition group-hover:text-white`}>
               <span class="text-xs tabular-nums sm:text-sm">{duracion !== null ? formatearDuracion(duracion) : "--:--"}</span>
               <span class="hidden sm:block"><Icon icon="akar-icons:heart" /></span>
               <span class="hidden sm:block"><Icon icon="akar-icons:circle-plus" /></span>
           </div>
       </div>
    </button>
</div>
