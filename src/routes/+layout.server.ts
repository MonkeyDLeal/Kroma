import axios from "axios"

export const load = async () => {
    const respuesta = await axios.get('https://leonardoapi.vercel.app/api/tracks')
    const artistas = await axios.get('https://leonardoapi.vercel.app/api/artists')
    const album = await axios.get('https://leonardoapi.vercel.app/api/albums')

    return {
        tracklist: respuesta.data.tracks,
        artist: artistas.data.artists,
        albumes: album.data.albums
    }
}

