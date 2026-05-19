import { useState, useEffect, useCallback } from 'react';

/**
 * SMNB - Neo-Tac-Toe (Redesign of kying18/tic-tac-toe)
 * Modernized by AI for SMNB Portfolio
 */

type Player = 'X' | 'O' | null;
type Move = {
  index: number;
  score: number;
};

export default function App() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [gameMode, setGameMode] = useState<'PvA' | 'PvP'>('PvA');
  const [winner, setWinner] = useState<Player | 'Draw'>(null);
  const [gameStatus, setGameStatus] = useState("Pick a cell");

  // Helper to get status message
  const getStatusMessage = (nextIsX: boolean, currentWinner: Player | 'Draw', mode: 'PvA' | 'PvP') => {
    if (currentWinner === 'Draw') return "It's a draw!";
    if (currentWinner === 'X') return mode === 'PvA' ? "You won! (Impossible?!)" : "Player X won!";
    if (currentWinner === 'O') return mode === 'PvA' ? "SMNB AI won!" : "Player O won!";
    
    if (mode === 'PvA') {
      return nextIsX ? "Your turn (X)" : "AI is thinking...";
    } else {
      return nextIsX ? "Player X's turn" : "Player O's turn";
    }
  };

  useEffect(() => {
    setGameStatus(getStatusMessage(isXNext, winner, gameMode));
  }, [isXNext, winner, gameMode]);

  // Sjekk vinner-logikk
  const checkWinner = (squares: Player[], player: Player): boolean => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] === player && squares[b] === player && squares[c] === player) {
        return true;
      }
    }
    return false;
  };

  // Minimax Algorithm (Ported from kying18/tic-tac-toe)
  const minimax = useCallback((newBoard: Player[], player: 'X' | 'O'): Move => {
    const availSpots = newBoard.map((v, i) => v === null ? i : null).filter((v): v is number => v !== null);

    if (checkWinner(newBoard, 'O')) return { index: -1, score: 10 };
    if (checkWinner(newBoard, 'X')) return { index: -1, score: -10 };
    if (availSpots.length === 0) return { index: -1, score: 0 };

    const moves: Move[] = [];
    for (let i = 0; i < availSpots.length; i++) {
      const move = {} as Move;
      move.index = availSpots[i];
      newBoard[availSpots[i]] = player;

      if (player === 'O') {
        const result = minimax(newBoard, 'X');
        move.score = result.score;
      } else {
        const result = minimax(newBoard, 'O');
        move.score = result.score;
      }

      newBoard[availSpots[i]] = null;
      moves.push(move);
    }

    let bestMove = 0;
    if (player === 'O') {
      let bestScore = -10000;
      for (let i = 0; i < moves.length; i++) {
        if (moves[i].score > bestScore) {
          bestScore = moves[i].score;
          bestMove = i;
        }
      }
    } else {
      let bestScore = 10000;
      for (let i = 0; i < moves.length; i++) {
        if (moves[i].score < bestScore) {
          bestScore = moves[i].score;
          bestMove = i;
        }
      }
    }
    return moves[bestMove];
  }, []);

  const handleClick = useCallback((i: number) => {
    setBoard((prevBoard) => {
      if (prevBoard[i] || winner) return prevBoard;
      
      const newBoard = [...prevBoard];
      const currentPlayer = isXNext ? 'X' : 'O';
      newBoard[i] = currentPlayer;
      
      if (checkWinner(newBoard, currentPlayer)) {
        setWinner(currentPlayer);
      } else if (newBoard.every(sq => sq !== null)) {
        setWinner("Draw");
      } else {
        setIsXNext(!isXNext);
      }
      
      return newBoard;
    });
  }, [isXNext, winner]);

  // AI-trekk (Utløses når det er 'O' sin tur og mode er PvA)
  useEffect(() => {
    if (gameMode === 'PvA' && !isXNext && !winner) {
      const timer = setTimeout(() => {
        const aiMove = minimax([...board], 'O');
        if (aiMove && aiMove.index !== -1) handleClick(aiMove.index);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isXNext, winner, board, minimax, handleClick, gameMode]);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  const toggleGameMode = () => {
    setGameMode(prev => prev === 'PvA' ? 'PvP' : 'PvA');
    resetGame();
  };

  return (
    <div id="game-container" className={`${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'} min-h-screen transition-colors duration-500 flex flex-col items-center justify-center font-sans p-4`}>
      
      {/* Header & Theme Toggle */}
      <div id="header" className="w-full max-w-md flex justify-between items-center mb-4">
        <h1 id="title" className="text-3xl font-black tracking-tighter italic text-cyan-500">
          SMNB <span className={isDarkMode ? 'text-white' : 'text-slate-800'}>NEO-TAC-TOE</span>
        </h1>
        <div className="flex gap-2">
          <button 
            id="mode-toggle"
            onClick={toggleGameMode}
            className={`px-3 py-1 text-xs font-bold rounded-lg border-2 transition-all active:scale-95 cursor-pointer flex items-center gap-1
              ${isDarkMode ? 'border-cyan-400 bg-slate-800 text-cyan-400' : 'border-slate-300 bg-white text-slate-600'}`}
          >
            {gameMode === 'PvA' ? 'VS AI' : 'VS PLAYER'}
          </button>
          <button 
            id="theme-toggle"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 rounded-full border-2 ${isDarkMode ? 'border-cyan-400 bg-slate-800' : 'border-slate-300 bg-white'} shadow-lg transition-all active:scale-95 cursor-pointer`}
            aria-label="Toggle theme"
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>

      {/* Game Status */}
      <div id="status-bar" className={`mb-6 text-lg font-medium py-2 px-6 rounded-full border ${isDarkMode ? 'border-slate-700 bg-slate-800/50' : 'border-slate-200 bg-white'} shadow-sm`}>
        {gameStatus}
      </div>

      {/* Board */}
      <div id="board" className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl">
        {board.map((val, i) => (
          <button
            id={`cell-${i}`}
            key={i}
            onClick={() => (gameMode === 'PvA' ? isXNext : true) && handleClick(i)}
            className={`w-24 h-24 sm:w-28 sm:h-28 text-4xl font-bold flex items-center justify-center rounded-xl transition-all
              ${!val && !winner ? 'hover:bg-cyan-500/10 cursor-pointer' : 'cursor-default'}
              ${isDarkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-slate-200'} border-2
              ${val === 'X' ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]' : 'text-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]'}
            `}
          >
            {val}
          </button>
        ))}
      </div>

      {/* Controls */}
      <button 
        id="reset-button"
        onClick={resetGame}
        className="mt-10 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-1 transition-all active:scale-95 cursor-pointer"
      >
        Restart Game
      </button>

      <footer id="footer" className="mt-12 opacity-50 text-sm">
        Original by kying18 • Redesigned by SMNB
      </footer>
    </div>
  );
}
