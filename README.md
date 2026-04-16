# Tenzies Game

A fun dice game built with React, TypeScript, and Vite. Roll dice until all ten dice show the same number to win!

## Game Rules

1. 🎲 Roll ten dice to start
2. 🔒 Click on any die to freeze it and keep its current value between rolls
3. 🎯 Keep rolling the unfrozen dice until all dice show the same value
4. 🎉 Win when all ten dice match!
5. ⏱️ Try to win in the fewest number of moves

## Features

- 🎮 Interactive dice game with click-to-freeze mechanics
- 🎨 Built with Tailwind CSS for modern styling
- 📊 Track your score and number of moves
- 🏆 Win popup celebration animation
- ⚡ Fast development experience with Vite
- 🛡️ Fully typed with TypeScript

## Tech Stack

- **React 19** - UI library
- **TypeScript ~6.0** - Type-safe JavaScript
- **Vite 8** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **clsx** - Conditional CSS class management

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The game will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm preview
```

### Lint Code

```bash
npm run lint
```

## Project Structure

```
src/
├── App.tsx                # Main game component
├── diceConfig.ts          # Dice configuration and types
├── utils.ts               # Utility functions (e.g., random die generation)
├── index.css              # Global styles (Tailwind)
├── main.tsx               # Entry point
├── components/
│   ├── Dice.tsx           # Dice container component
│   ├── Die.tsx            # Individual die component
│   ├── MainButton.tsx     # Roll/New Game button
│   └── WinPopup.tsx       # Victory celebration popup
└── types/
    └── mainTypes.ts       # TypeScript type definitions
```

## How to Play

1. Click the **"Roll"** button to roll all unfrozen dice
2. Click on any die you want to freeze (locked dice won't roll next time)
3. Keep rolling and freezing dice until all match
4. Win the game and see your score!
5. Click **"New Game"** to play again

## Styling

This project uses **Tailwind CSS v4** for all styling. Components use Tailwind utility classes for responsive and modern design without additional CSS files.
import reactDom from 'eslint-plugin-react-dom'
