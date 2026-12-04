<script lang="ts">
  import { tracksState } from "#lib/state/track.svelte.ts";
    import Icon from "@iconify/svelte";


</script>

<div class="fixed bottom-4 left-70 right-4 z-50">

    <div class="flex w-full items-center justify-between gap-5 rounded-2xl bg-primary px-5 py-3 shadow-[0_0_25px_rgba(255,77,131,0.3)]">

        <!-- INFORMACIÓN DE LA CANCIÓN -->
        <div class="flex flex-1 items-center gap-3 min-w-0">

            <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-night">
               <img src="{tracksState.current?.album.thumbnail}" alt="">
            </div>

            <div class="flex min-w-0 flex-col font-Jakarta-sans">
                <span class="truncate text-sm font-bold text-white">
                    {tracksState.current?.title}
                </span>

                <span class="truncate text-xs text-white/75">
                    {tracksState.current?.artist.name}
                </span>
            </div>

            <Icon
                icon="akar-icons:heart"
                class="hidden text-xl text-white/80 sm:block"
            />

        </div>

        <!-- CONTROLES DEL REPRODUCTOR -->
        <div class="flex flex-1 flex-col items-center gap-2">

            <div class="flex items-center gap-5 text-white">

                <Icon
                    icon="mdi:shuffle"
                    class="hidden cursor-pointer text-xl hover:text-blue-night sm:block"
                />

                <Icon
                    icon="mdi:skip-previous"
                    class="cursor-pointer text-2xl hover:text-blue-night"
                />

                <button class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-primary transition hover:scale-110">
                    <Icon icon="mdi:play" class="text-2xl" />
                </button>

                <Icon
                    icon="mdi:skip-next"
                    class="cursor-pointer text-2xl hover:text-blue-night"
                />

                <Icon
                    icon="mdi:repeat"
                    class="hidden cursor-pointer text-xl hover:text-blue-night sm:block"
                />

            </div>

            <!-- BARRA DE PROGRESO -->
            <div class="hidden w-full items-center gap-2 text-xs text-white sm:flex">

                <span>1:45</span>

                <div class="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
                    <div class="h-full w-[40%] rounded-full bg-white"></div>
                </div>

                <span>3:28</span>

            </div>

        </div>

        <!-- VOLUMEN Y OPCIONES -->
        <div class="hidden flex-1 items-center justify-end gap-4 text-white md:flex">

            <Icon
                icon="mdi:playlist-music"
                class="cursor-pointer text-xl hover:text-blue-night"
            />

            <Icon
                icon="mdi:volume-high"
                class="text-xl"
            />

            <div class="h-1 w-24 overflow-hidden rounded-full bg-white/30">
                <div class="h-full w-[70%] rounded-full bg-white"></div>
            </div>

            <Icon
                icon="mdi:arrow-expand"
                class="cursor-pointer text-xl hover:text-blue-night"
            />

        </div>

    </div>

</div>
