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
    title: string;
    image: string;
    thumbnail: string;
  };
}
