<script lang="ts">
    import TrackItem from "#lib/components/trackItem.svelte";
    import type { PageProps } from "./$types";

    const propiedades: PageProps = $props()

</script>

{#each propiedades.data.tracklist  as track}

<TrackItem 
    {...track}

 />

{/each}

