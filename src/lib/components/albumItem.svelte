<script lang="ts">
    import type { Album } from "#lib/types/albumTracks.ts";

    const albumItem: Album = $props()

</script>

<div class="group relative aspect-square overflow-hidden rounded-2xl border border-white/5 bg-surface">
    <img
        src={albumItem.image}
        alt={albumItem.title}
        class="h-full w-full rounded-2xl object-cover opacity-70 transition duration-300 ease-in-out group-hover:scale-105 group-hover:opacity-100"
    >
    <div class="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
    <div class="absolute bottom-2 left-3 right-3 sm:bottom-3">
        <span class="block truncate font-Jakarta-sans text-base font-bold text-white transition group-hover:text-secondary sm:text-2xl">{albumItem.title}</span>
    </div>
</div>
