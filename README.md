# Tic-Tac-Toe (Vanilla JS + Bootstrap)

A simple **Tic-Tac-Toe** built with **JavaScript** and **Bootstrap**, created to practice **DOM manipulation**, event handling, and basic game state logic.  
Play against a friend on the same device. No frameworks, no build step.

---

## Demo GIFs

<p align="center">
  <img src="assets/winner.gif" width="420" alt="Gameplay">
  <img src="assets/restart.gif" width="420" alt="Reset">
</p>

---

## Tech Stack

- **HTML5**
- **CSS3 / Bootstrap 5**
- **JavaScript (ES6+)** — DOM APIs only

---

## Features

- 3×3 grid with click-to-place
- Win & draw detection with a simple highlight
- Turn indicator (X / O)
- Restart game button
- Responsive layout with Bootstrap

---

## How It Works

- The board is represented as a 9-cell array.
- Clicks update both the **DOM** and the in-memory board.
- After each move, a win/draw check runs (rows, columns, diagonals).
- UI updates the turn label and disables cells when the round ends.

---

## Run Locally

```bash
git clone https://github.com/yourusername/tic-tac-toe.git
cd tic-tac-toe
# open index.html in your browser
