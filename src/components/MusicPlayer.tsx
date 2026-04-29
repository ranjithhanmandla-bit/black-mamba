import { useEffect, useRef, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, VolumeX, Volume2 } from 'lucide-react';
import { DEMO_TRACKS } from '../types';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DEMO_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Playback failed:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [currentTrackIndex, isPlaying]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DEMO_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DEMO_TRACKS.length) % DEMO_TRACKS.length);
    setIsPlaying(true);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleEnded = () => {
    skipForward();
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col gap-4 w-full h-full lg:h-auto">
      <h2 className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-2">Now Playing</h2>
      
      <div className="space-y-4">
        {DEMO_TRACKS.map((track, i) => {
          const isActive = i === currentTrackIndex;
          return (
            <div 
              key={track.id}
              className={`flex items-center gap-4 group cursor-pointer transition-opacity ${isActive ? 'opacity-100' : 'opacity-50 hover:opacity-100'}`}
              onClick={() => { setCurrentTrackIndex(i); setIsPlaying(true); }}
            >
              <div className={`w-12 h-12 rounded flex items-center justify-center ${isActive ? 'bg-gradient-to-br from-cyan-500 to-blue-600 shadow-[0_0_10px_rgba(6,182,212,0.3)]' : 'bg-white/10'}`}>
                {isActive && isPlaying ? (
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                ) : (
                  <div className="w-2 h-2 border border-white rounded-full"></div>
                )}
              </div>
              <div className="overflow-hidden">
                <div className={`text-sm font-bold truncate ${isActive ? 'text-white' : 'text-slate-200'}`}>{track.title}</div>
                <div className={`text-[11px] truncate ${isActive ? 'text-cyan-400' : 'text-slate-400'}`}>{track.artist}</div>
              </div>
            </div>
          );
        })}
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleEnded} 
        preload="metadata"
      />

      <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-6">
        {/* Playback Controls */}
        <div className="flex items-center justify-center gap-8">
          <button 
            onClick={skipBackward}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <SkipBack size={20} fill="currentColor" />
          </button>
          
          <button 
            onClick={togglePlayPause}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause size={24} fill="currentColor"/> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>

          <button 
            onClick={skipForward}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <SkipForward size={20} fill="currentColor" />
          </button>
        </div>

        {/* Volume & Details */}
        <div className="flex items-center gap-3 w-full">
           <button onClick={toggleMute} className="text-slate-400 hover:text-white transition-colors flex-shrink-0">
             {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
           </button>
           <div className="flex-1 h-1 bg-white/10 rounded-full relative overflow-hidden group flex items-center">
             <input 
               type="range" 
               min="0" 
               max="1" 
               step="0.01" 
               value={isMuted ? 0 : volume}
               onChange={(e) => setVolume(parseFloat(e.target.value))}
               className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
             />
             <div 
               className="h-full bg-cyan-500 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.6)]" 
               style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
             ></div>
           </div>
        </div>
      </div>
    </div>
  );
}
