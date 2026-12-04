import type { Track } from "#lib/types/track.ts";

interface TracksState {
    current: null | Track
}

export const tracksState: TracksState = $state({
    current: null
}) 