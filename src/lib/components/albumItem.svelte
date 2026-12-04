<script lang="ts">
  import type { Album } from "#lib/types/albumTracks.ts";
  import type { Track } from "#lib/types/track.ts";

const albumItem: Track = $props()

</script>

<div class="relative group ">
    <div class="w-full h-full overflow-hidden rounded-3xl">
        <img src="{albumItem.album.image}" alt="" class="rounded-2xl w-full h-full object-cover opacity-50 hover:opacity-100 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">    
    </div>
    <div class="absolute left-3 bottom-3">
        <span class="text-white group-hover:text-tertiary text-3xl font-Jakarta-sans font-bold ">{albumItem.album.title}</span>
    </div>
</div>