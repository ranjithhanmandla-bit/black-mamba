import { useState, useEffect, useCallback, useRef } from 'react';
import { Point } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIR: Point = { x: 0, y: -1 }; // Moving up
const BASE_SPEED = 150;

function getRandomFoodPosition(snake: Point[]): Point {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    const isOnSnake = snake.some((segment) => segment.x === newFood.x && segment.y === newFood.y);
    if (!isOnSnake) break;
  }
  return newFood;
}

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIR);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  
  const directionRef = useRef(direction);
  directionRef.current = direction;

  const gameContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFood(getRandomFoodPosition(INITIAL_SNAKE));
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ') {
        if (gameOver) {
          resetGame();
        } else {
          setHasStarted(true);
          setIsPaused((p) => !p);
        }
        return;
      }

      if (gameOver || isPaused || !hasStarted) {
        if (!hasStarted && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
            setHasStarted(true);
        } else {
            return;
        }
      }

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    },
    [gameOver, isPaused, hasStarted]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (gameOver || isPaused || !hasStarted) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const currentDir = directionRef.current;
        const newHead = {
          x: head.x + currentDir.x,
          y: head.y + currentDir.y,
        };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(getRandomFoodPosition(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const currentSpeed = Math.max(50, BASE_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, currentSpeed);

    return () => clearInterval(intervalId);
  }, [direction, food, gameOver, isPaused, score, hasStarted]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIR);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setHasStarted(false);
    setFood(getRandomFoodPosition(INITIAL_SNAKE));
  };

  return (
    <div 
      className="flex flex-col w-full h-full p-4 sm:p-12 relative flex-1"
      ref={gameContainerRef}
      tabIndex={0} 
      onClick={() => gameContainerRef.current?.focus()}
    >
      <div className="absolute inset-0 grid grid-cols-[repeat(20,minmax(0,1fr))] grid-rows-[repeat(15,minmax(0,1fr))] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="flex justify-between items-start mb-8 z-10 relative">
        <div className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg hidden sm:block">
          <span className="text-cyan-400 text-xs font-mono tracking-widest uppercase">Mode: Infinity</span>
        </div>
        <div className="text-right">
          <div className="text-4xl font-mono font-bold text-white tracking-tighter flex items-center justify-end gap-3">
             {score.toString().padStart(4, '0')}
             {isPaused && hasStarted && !gameOver && <span className="text-xs text-fuchsia-400 animate-pulse ml-2 block">PAUSED</span>}
          </div>
          <div className="text-[10px] text-slate-500 uppercase">Score Earned</div>
        </div>
      </div>

      <div className="relative w-full flex-1 flex justify-center items-center z-10 min-h-[300px]">
        <div 
          className="relative bg-black/60 border border-white/10 rounded overflow-hidden shadow-[0_0_30px_rgba(34,211,238,0.1)] backdrop-blur-sm"
          style={{
            width: `min(100%, 600px)`,
            aspectRatio: '1',
          }}
        >
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '5% 5%' 
            }}
          />

          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className={`absolute rounded-[2px] transition-all duration-75 ${
                  isHead 
                    ? 'bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)] z-10 border-2 border-white/50' 
                    : 'bg-cyan-400/60 border border-cyan-400/80 shadow-[0_0_10px_rgba(34,211,238,0.2)] z-0'
                }`}
                style={{
                  width: '5%',
                  height: '5%',
                  left: `${(segment.x / GRID_SIZE) * 100}%`,
                  top: `${(segment.y / GRID_SIZE) * 100}%`,
                }}
              >
                {isHead && (
                  <div className="flex justify-around mt-1 px-1 h-full items-start">
                    <div className="w-[20%] aspect-square bg-black rounded-full"></div>
                    <div className="w-[20%] aspect-square bg-black rounded-full"></div>
                  </div>
                )}
              </div>
            );
          })}

          <div
            className="absolute bg-fuchsia-500 rounded-full shadow-[0_0_20px_rgba(217,70,239,0.8)] animate-pulse flex justify-center"
            style={{
              width: '5%',
              height: '5%',
              left: `${(food.x / GRID_SIZE) * 100}%`,
              top: `${(food.y / GRID_SIZE) * 100}%`,
              transform: 'scale(0.8)'
            }}
          >
             <div className="w-[40%] h-[30%] bg-fuchsia-300 mt-1 rounded-full"></div>
          </div>

          {!hasStarted && !gameOver && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 z-20">
              <h2 className="text-3xl font-bold text-white mb-4 tracking-tighter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">NEO-SYNTH ARCADE</h2>
              <p className="text-cyan-400 font-mono text-sm">Press any arrow key to start</p>
              <p className="text-slate-500 font-mono text-xs mt-4">Spacebar to play/pause</p>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center z-20">
              <h2 className="text-4xl font-bold text-white mb-2 tracking-tighter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">GAME OVER</h2>
              <p className="text-fuchsia-400 font-mono text-xl mb-6">FINAL SCORE: {score}</p>
              <button 
                onClick={resetGame}
                className="px-6 py-3 bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-all font-sans uppercase tracking-widest text-xs font-bold rounded shadow-[0_0_15px_rgba(255,255,255,0.1)] focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="text-center mt-6 hidden sm:block z-10 relative">
        <p className="text-xs text-slate-500 border border-white/10 inline-block px-4 py-2 rounded-full bg-white/5 shadow-sm">Use arrow keys or WASD to control the rhythm</p>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-2 w-full max-w-[250px] mx-auto sm:hidden z-10 relative">
        <div />
        <button onTouchStart={() => setDirection({ x: 0, y: -1 })} className="p-4 bg-white/5 active:bg-cyan-500/20 rounded flex items-center justify-center text-cyan-400 border border-white/10">▲</button>
        <div />
        <button onTouchStart={() => setDirection({ x: -1, y: 0 })} className="p-4 bg-white/5 active:bg-cyan-500/20 rounded flex items-center justify-center text-cyan-400 border border-white/10">◀</button>
        <button onTouchStart={() => {
            if(gameOver) resetGame();
            else if(!hasStarted) setHasStarted(true);
        }} className="p-4 bg-white/5 active:bg-fuchsia-500/20 rounded flex items-center justify-center text-fuchsia-400 border border-white/10 text-xs font-bold">SEL</button>
        <button onTouchStart={() => setDirection({ x: 1, y: 0 })} className="p-4 bg-white/5 active:bg-cyan-500/20 rounded flex items-center justify-center text-cyan-400 border border-white/10">▶</button>
        <div />
        <button onTouchStart={() => setDirection({ x: 0, y: 1 })} className="p-4 bg-white/5 active:bg-cyan-500/20 rounded flex items-center justify-center text-cyan-400 border border-white/10">▼</button>
        <div />
      </div>
    </div>
  );
}
