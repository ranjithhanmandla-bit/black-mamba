import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2 } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans flex flex-col relative overflow-hidden selection:bg-fuchsia-500/30">
      
      {/* Ambient Background Glows */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-fuchsia-900/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Header Navigation */}
      <header className="h-16 flex items-center justify-between px-4 sm:px-8 border-b border-white/10 bg-black/40 backdrop-blur-md z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            <div className="w-4 h-4 bg-black rounded-sm"></div>
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-white">NEO-SYNTH <span className="text-cyan-400 font-light italic text-sm ml-1">ARCADE</span></h1>
        </div>
        <div className="hidden sm:flex gap-8 text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
          <span className="text-cyan-400 border-b border-cyan-400 pb-1">Snake Arena</span>
          <span className="hover:text-white cursor-pointer transition-colors">Leaderboard</span>
          <span className="hover:text-white cursor-pointer transition-colors">Settings</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col lg:flex-row p-4 sm:p-6 gap-6 relative z-10 w-full max-w-[1400px] mx-auto overflow-hidden">
        
        {/* Sidebar: Music Library & Stats */}
        <aside className="w-full lg:w-72 flex flex-col gap-4 order-2 lg:order-1 overflow-y-auto no-scrollbar pb-4 lg:pb-0 shrink-0">
          <MusicPlayer />
          
          <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col shrink-0">
            <h2 className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-4">Player Statistics</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                <div className="text-[10px] text-slate-500 uppercase">Network</div>
                <div className="text-xl font-mono text-cyan-400 font-bold">ONLINE</div>
              </div>
              <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                <div className="text-[10px] text-slate-500 uppercase">Latency</div>
                <div className="text-xl font-mono text-fuchsia-400 font-bold">12ms</div>
              </div>
            </div>
            <div className="mt-6">
              <div className="text-[10px] text-slate-500 uppercase mb-2">Game Difficulty</div>
              <div className="flex gap-1">
                <div className="h-1 flex-1 bg-cyan-500 rounded-l-full"></div>
                <div className="h-1 flex-1 bg-cyan-500"></div>
                <div className="h-1 flex-1 bg-cyan-500/30"></div>
                <div className="h-1 flex-1 bg-cyan-500/30 rounded-r-full"></div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Window: Snake Game */}
        <section className="flex-1 bg-black rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden group order-1 lg:order-2 flex flex-col lg:min-h-[500px]">
          <SnakeGame />
        </section>

      </main>
    </div>
  );
}
