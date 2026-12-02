export interface Track {
  id: string;
  title: string;
  audio: string;
  artist: {
    name: string;
    image: string;
    thumbnail: string;
  };
  album: {
    name: string;
    image: string;
    thumbnail: string;
  };
}
