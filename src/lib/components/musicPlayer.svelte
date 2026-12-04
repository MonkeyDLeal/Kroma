<script lang="ts">
    import { tracksState } from "#lib/state/tracks.svelte.ts";
    import Icon from "@iconify/svelte";

    let elementoPlay: null | HTMLAudioElement = $state(null)

    let currentTime = $state(0)
    let duration = $state(0)
    let volume = $state(0.7)
    let isPlaying = $state(false)
    let isMuted = $state(false)
    let shuffle = $state(false)
    let repeat = $state(false)

    const progress = $derived(duration > 0 ? (currentTime / duration) * 100 : 0)
    const volumeLevel = $derived(isMuted ? 0 : volume)

    const formatTime = (segundos: number) => {
        if (!Number.isFinite(segundos) || segundos < 0) return "0:00"
        const min = Math.floor(segundos / 60)
        const seg = Math.floor(segundos % 60)
        return `${min}:${seg.toString().padStart(2, "0")}`
    }

    const playCancion = () => {
        if (!elementoPlay) return
        if (elementoPlay.paused) {
            elementoPlay.play()
        } else {
            elementoPlay.pause()
        }
    }

    const siguienteCancion = () => {
        const lista = tracksState.list
        if (!lista.length) return

        const indexCancion = lista.findIndex((track) => track.id == tracksState.current?.id)

        if (shuffle && lista.length > 1) {
            let randomIndex = indexCancion
            while (randomIndex === indexCancion) {
                randomIndex = Math.floor(Math.random() * lista.length)
            }
            tracksState.current = lista[randomIndex]
            return
        }

        tracksState.current = lista[(indexCancion + 1) % lista.length]
    }

    const anteriorCancion = () => {
        const lista = tracksState.list
        if (!lista.length) return

        if (elementoPlay && elementoPlay.currentTime > 3) {
            elementoPlay.currentTime = 0
            return
        }

        const indexCancion = lista.findIndex((track) => track.id == tracksState.current?.id)
        tracksState.current = lista[(indexCancion - 1 + lista.length) % lista.length]
    }

    const cambiarTiempo = (event: Event) => {
        const nuevoTiempo = Number((event.target as HTMLInputElement).value)
        currentTime = nuevoTiempo
        if (elementoPlay) elementoPlay.currentTime = nuevoTiempo
    }

    const cambiarVolumen = (event: Event) => {
        volume = Number((event.target as HTMLInputElement).value)
        isMuted = false
        if (elementoPlay) elementoPlay.volume = volume
    }

    const alternarSilencio = () => {
        isMuted = !isMuted
        if (elementoPlay) elementoPlay.muted = isMuted
    }

    const alTerminar = () => {
        if (repeat && elementoPlay) {
            elementoPlay.currentTime = 0
            elementoPlay.play()
            return
        }
        siguienteCancion()
    }

    $effect(() => {
        const track = tracksState.current
        const audio = elementoPlay

        if (audio && track) {
            audio.load()
            currentTime = 0
            duration = 0
            audio.play().catch(() => {})
        }
    })

    $effect(() => {
        if (elementoPlay) elementoPlay.volume = volume
    })
</script>

<div class="fixed bottom-0 left-0 right-0 z-50 lg:bottom-4 lg:left-72 lg:right-4">

    <div class="flex w-full items-center justify-between gap-3 rounded-t-2xl border-t border-white/10 bg-surface-2/95 px-3 py-2.5 shadow-2xl backdrop-blur-xl sm:gap-5 sm:rounded-2xl sm:border sm:px-5 sm:py-3">

        <!-- INFORMACIÓN DE LA CANCIÓN -->
        <div class="flex min-w-0 flex-1 items-center gap-3">

            <div class="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-blue-night sm:h-12 sm:w-12">
                {#if tracksState.current?.album.thumbnail}
                    <img src={tracksState.current.album.thumbnail} alt="" class="h-full w-full object-cover">
                {:else}
                    <Icon icon="solar:soundwave-bold" class="text-2xl text-gris-muted" />
                {/if}
            </div>

            <div class="flex min-w-0 flex-col font-Jakarta-sans">
                <span class="truncate text-sm font-bold text-white">
                    {tracksState.current?.title ?? "Sin canción"}
                </span>
                <span class="truncate text-xs text-gris-lavanda">
                    {tracksState.current?.artist.name ?? ""}
                </span>
            </div>

            <Icon
                icon="akar-icons:heart"
                class="hidden text-xl text-gris-lavanda transition hover:text-tertiary sm:block"
            />

        </div>

        <!-- CONTROLES DEL REPRODUCTOR -->
        <div class="flex shrink-0 flex-col items-center gap-1.5 sm:flex-1">

            <div class="flex items-center gap-3 text-white sm:gap-5">

                <Icon
                    icon="mdi:shuffle"
                    class={`hidden cursor-pointer text-xl transition hover:text-secondary sm:block ${shuffle ? "text-secondary" : ""}`}
                    onclick={() => (shuffle = !shuffle)}
                />

                <Icon
                    icon="mdi:skip-previous"
                    class="cursor-pointer text-2xl transition hover:text-secondary"
                    onclick={anteriorCancion}
                />

                <button 
                    class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-primary text-white transition hover:scale-110 hover:bg-primary/90" 
                    onclick={playCancion}
                    aria-label={isPlaying ? "Pausar" : "Reproducir"}
                >
                    <Icon icon={isPlaying ? "mdi:pause" : "mdi:play"} class="text-2xl" />
                </button>

                <Icon
                    icon="mdi:skip-next"
                    class="cursor-pointer text-2xl transition hover:text-secondary"
                    onclick={siguienteCancion}
                />

                <Icon
                    icon="mdi:repeat"
                    class={`hidden cursor-pointer text-xl transition hover:text-secondary sm:block ${repeat ? "text-secondary" : ""}`}
                    onclick={() => (repeat = !repeat)}
                />

            </div>

            <!-- BARRA DE PROGRESO -->
            <div class="hidden w-full items-center gap-2 text-xs text-gris-lavanda sm:flex">

                <span class="w-9 text-right tabular-nums">{formatTime(currentTime)}</span>

                <div class="group relative flex h-3 flex-1 items-center">
                    <div class="absolute h-1 w-full overflow-hidden rounded-full bg-white/15">
                        <div class="h-full rounded-full bg-gradient-to-r from-primary to-secondary" style={`width: ${progress}%`}></div>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max={duration || 0}
                        step="0.1"
                        value={currentTime}
                        oninput={cambiarTiempo}
                        aria-label="Progreso de la canción"
                        class="relative z-10 h-3 w-full cursor-pointer appearance-none bg-transparent
                               [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3
                               [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full
                               [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:opacity-0
                               [&::-webkit-slider-thumb]:transition-opacity group-hover:[&::-webkit-slider-thumb]:opacity-100
                               [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:border-0
                               [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white"
                    />
                </div>

                <span class="w-9 tabular-nums">{formatTime(duration)}</span>

            </div>

        </div>

        <!-- VOLUMEN Y OPCIONES -->
        <div class="hidden flex-1 items-center justify-end gap-4 text-gris-lavanda lg:flex">

            <Icon
                icon="mdi:playlist-music"
                class="cursor-pointer text-xl transition hover:text-secondary"
            />

            <Icon
                icon={volumeLevel === 0 ? "mdi:volume-off" : "mdi:volume-high"}
                class="cursor-pointer text-xl transition hover:text-secondary"
                onclick={alternarSilencio}
            />

            <div class="group relative flex h-3 w-24 items-center">
                <div class="absolute h-1 w-full overflow-hidden rounded-full bg-white/15">
                    <div class="h-full rounded-full bg-gradient-to-r from-primary to-secondary" style={`width: ${volumeLevel * 100}%`}></div>
                </div>
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volumeLevel}
                    oninput={cambiarVolumen}
                    aria-label="Volumen"
                    class="relative z-10 h-3 w-full cursor-pointer appearance-none bg-transparent
                           [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3
                           [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full
                           [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:opacity-0
                           [&::-webkit-slider-thumb]:transition-opacity group-hover:[&::-webkit-slider-thumb]:opacity-100
                           [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:border-0
                           [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white"
                />
            </div>

            <Icon
                icon="mdi:arrow-expand"
                class="cursor-pointer text-xl transition hover:text-secondary"
            />

        </div>

    </div>

    <audio
        src={tracksState.current?.audio}
        autoplay
        bind:this={elementoPlay}
        ontimeupdate={() => { if (elementoPlay) currentTime = elementoPlay.currentTime }}
        ondurationchange={() => { if (elementoPlay) duration = elementoPlay.duration }}
        onloadedmetadata={() => { if (elementoPlay) duration = elementoPlay.duration }}
        onplay={() => (isPlaying = true)}
        onpause={() => (isPlaying = false)}
        onended={alTerminar}
    ></audio>

</div>
