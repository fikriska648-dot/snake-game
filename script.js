const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreDisplay = document.getElementById("score");
const gameOverDisplay = document.getElementById("gameOver");
const finalScoreText = document.getElementById("finalScore");

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake, apple, velocity, score, isGameOver;

// Mulai game
function startGame() {
  snake = [{ x: 10, y: 10 }];
  apple = randomApple();
  velocity = { x: 1, y: 0 };
  score = 0;
  isGameOver = false;
  gameOverDisplay.classList.add("hidden");
  updateScore();
}

function randomApple() {
  return {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount)
  };
}

function updateScore() {
  scoreDisplay.textContent = `Skor: ${score}`;
}

function gameLoop() {
  if (isGameOver) return;

  update();
  draw();
}

function update() {
  const head = {
    x: snake[0].x + velocity.x,
    y: snake[0].y + velocity.y
  };

  // Cek tabrakan
  if (
    head.x < 0 || head.x >= tileCount ||
    head.y < 0 || head.y >= tileCount ||
    snake.some(segment => segment.x === head.x && segment.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  // Makan apel
  if (head.x === apple.x && head.y === apple.y) {
    score++;
    updateScore();
    apple = randomApple();
  } else {
    snake.pop();
  }
}

function draw() {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Gambar ular
  ctx.fillStyle = "#00FF00";
  snake.forEach((segment, index) => {
    ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
  });

  // Gambar apel
  ctx.fillStyle = "red";
  ctx.beginPath();
  ctx.arc(
    apple.x * gridSize + gridSize / 2,
    apple.y * gridSize + gridSize / 2,
    gridSize / 2 - 2,
    0,
    Math.PI * 2
  );
  ctx.fill();
}

function endGame() {
  isGameOver = true;
  finalScoreText.textContent = `Skor Akhir: ${score}`;
  gameOverDisplay.classList.remove("hidden");
}

function restartGame() {
  startGame();
}

document.addEventListener("keydown", e => {
  switch (e.key) {
    case "ArrowUp":
    case "w":
      if (velocity.y === 0) velocity = { x: 0, y: -1 };
      break;
    case "ArrowDown":
    case "s":
      if (velocity.y === 0) velocity = { x: 0, y: 1 };
      break;
    case "ArrowLeft":
    case "a":
      if (velocity.x === 0) velocity = { x: -1, y: 0 };
      break;
    case "ArrowRight":
    case "d":
      if (velocity.x === 0) velocity = { x: 1, y: 0 };
      break;
  }
});

// Swipe support (mobile)
let touchStartX = 0;
let touchStartY = 0;

canvas.addEventListener("touchstart", e => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
});

canvas.addEventListener("touchmove", e => {
  if (e.cancelable) e.preventDefault(); // stop scrolling

  const dx = e.touches[0].clientX - touchStartX;
  const dy = e.touches[0].clientY - touchStartY;

  if (Math.abs(dx) > Math.abs(dy)) {
    // horizontal swipe
    if (dx > 0 && velocity.x === 0) velocity = { x: 1, y: 0 };
    else if (dx < 0 && velocity.x === 0) velocity = { x: -1, y: 0 };
  } else {
    // vertical swipe
    if (dy > 0 && velocity.y === 0) velocity = { x: 0, y: 1 };
    else if (dy < 0 && velocity.y === 0) velocity = { x: 0, y: -1 };
  }
});

startGame();
setInterval(gameLoop, 100);
