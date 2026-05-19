# SMNB Neo-Tac-Toe 🎮

A modern, state-of-the-art Tic-Tac-Toe application built with React and Tailwind CSS. This project is a redesign of the classic CLI implementation by kying18, transformed into a polished web experience with glassmorphism aesthetics and neon effects.

## Features ✨

- **Unbeatable AI:** Integrated Minimax algorithm makes the AI impossible to beat in Player vs AI mode.
- **PvP Mode:** Switch to Player vs Player mode to challenge a friend locally.
- **Glassmorphism UI:** A sleek, modern interface with backdrop blurs and neon highlights.
- **Dynamic Themes:** Toggle between Dark and Light modes with smooth transitions.
- **Responsive Design:** Playable on both desktop and mobile devices.

## How to Play 🕹️

1. **Choose Your Mode:** Use the toggle at the top right to switch between **VS AI** and **VS PLAYER**.
2. **Make Your Move:**
   - In **VS AI** mode, you are **X**. Click any empty cell on the 3x3 grid to place your mark. The AI (**O**) will immediately calculate the best move and respond.
   - In **VS PLAYER** mode, players take turns placing **X** and **O**.
3. **Winning the Game:** The first player (or AI) to get three of their marks in a horizontal, vertical, or diagonal row wins.
4. **Draw:** If all cells are filled and no player has three in a row, the game ends in a draw.
5. **Restart:** Click the **Restart Game** button at any time to clear the board and start fresh.

## Technology Stack 🛠️

- **React:** For declarative UI components and state management.
- **Tailwind CSS:** For modern, utility-first styling and animations.
- **Vite:** For a lightning-fast development environment and optimized builds.
- **Minimax Algorithm:** The brain behind the unbeatable AI logic.

## Technical Details 🧠

The AI uses the **Minimax algorithm**, a recursive backtracking algorithm used in decision-making and game theory. It explores all possible moves and chooses the one that minimizes the potential loss for a maximum-loss (worst-case) scenario.

---
*Created with ❤️ by SMNB Portfolio AI.*
