export type Point = { x: number; y: number };

export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
}

export const DEMO_TRACKS: Track[] = [
  {
    id: "t1",
    title: "Cybernetic Genesis",
    artist: "AI Alpha",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: "t2",
    title: "Neon Overdrive",
    artist: "AI Beta",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: "t3",
    title: "Synthwave Dreamscape",
    artist: "AI Gamma",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
];
