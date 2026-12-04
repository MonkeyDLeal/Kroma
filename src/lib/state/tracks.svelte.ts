import type { Track } from "#lib/types/track.ts"

interface TracksState {
    current: null | Track
    list: Track[]
}

export const tracksState: TracksState = $state({
    current: null,
    list: [],
})





$effect.root(() => {

    const cancionQueEstaSonando = localStorage.getItem('currentTrack')

    if (cancionQueEstaSonando) {
        tracksState.current = JSON.parse(cancionQueEstaSonando)
    }


    $effect(() => {
        if (tracksState.current) {
            localStorage.setItem('currentTrack', JSON.stringify(tracksState.current))
        }
    })

})

