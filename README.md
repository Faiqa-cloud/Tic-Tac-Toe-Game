# 🎮 Tic Tac Toe Game

## 📌 Project Overview
This is a fully functional and responsive Tic Tac Toe web application built using JavaScript, HTML, and CSS.

The game allows a user to play against a simple computer opponent. It handles real-time interactions, win detection, and game state management efficiently.

The UI is designed to be clean and responsive, ensuring smooth gameplay across different screen sizes.

---

## ⚙️ Technologies Used
- JavaScript (Core Logic & Game Handling)
- CSS (Styling & Responsiveness)
- HTML (Structure)

---

## 🚀 Features

### 🎯 Game Functionality
- User can select their player (X or O)
- Interactive 3×3 grid system
- Real-time move updates on click
- Automatic computer move (random logic)
- Game prevents invalid moves (no overwriting cells)

---

### 🧠 Game Logic
- Tracks game state using an array (`inputcells`)
- Predefined winning conditions
- Automatically detects:
  - Win
  - Draw
- Highlights winning cells
- Displays result dynamically

---

### 🔁 User Controls
- Restart button resets the game instantly
- Player selection before game starts
- Game pauses when:
  - Computer is making a move
  - Game ends

---

## 🛠️ How It Works (Process)
1. User selects a player (X or O)
2. User clicks on a cell:
   - Cell updates with current player
   - Game checks for winner
3. If no winner:
   - Turn switches
   - Computer randomly selects an empty cell
4. Game continues until:
   - A player wins
   - Or all cells are filled (Draw)
5. Restart button resets everything

---

## 📚 What I Learned
- DOM manipulation using `querySelector` and `addEventListener`
- Managing game state using arrays
- Implementing win condition algorithms
- Handling asynchronous behavior (`setTimeout` for computer move)
- Controlling UI updates dynamically
- Writing cleaner and structured JavaScript logic

---

## 🔧 Future Improvements
- Improve AI (currently random → upgrade to smart AI / minimax)
- Add animations and better UI/UX
- Add score tracking system
- Add multiplayer mode (2 players)
- Improve mobile responsiveness further

---

## 🚀 Live Demo

<p align="center">
  <a href="https://mytictactoewebappgame.netlify.app">
    <img src="https://img.shields.io/badge/Play-Now-green?style=for-the-badge" />
  </a>
</p>

---

## 📈 Project Value
This project demonstrates:
- Strong JavaScript fundamentals  
- Real-world problem solving  
- Ability to build and deploy interactive web apps  
