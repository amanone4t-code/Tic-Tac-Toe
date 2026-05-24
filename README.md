# Tic Tac Toe

A classic Tic Tac Toe game built with React. Two players take turns placing X and O on a 3x3 grid. The first player to get three marks in a row, column, or diagonal wins the round.

## Features

- Two-player gameplay with alternating turns
- Win detection for all eight possible winning combinations
- Draw detection when the board is full with no winner
- Score tracking across multiple rounds
- Winning squares are highlighted at the end of each round
- Restart button to begin a new round
- Reset scores option to clear all tracked results

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4

## Getting Started

Install dependencies:

```
npm install
```

Start the development server:

```
npm run dev
```

## Project Structure

```
src/
  App.jsx              Main app layout
  main.jsx             Entry point
  index.css            Styles and design system
  components/
    Board.jsx          Game board with state and logic
    Square.jsx         Individual square button
    StatusBar.jsx      Displays current turn or result
    ScoreBoard.jsx     Tracks wins and draws
```
