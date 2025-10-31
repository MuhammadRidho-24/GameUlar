const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('highScore');
const gameOverElement = document.getElementById('gameOver');
const startButton = document.getElementById('startButton');
const restartButton = document.getElementById('restartButton');

const gridSize = 20;
const gridwidth = canvas.width / gridSize;
const gridheight = canvas.height / gridSize;
let snake = [{x: Math.floor(gridwidth / 2), y: Math.floor(gridheight / 2)}];
let food = {x:5 , y:5};
let direction = "right"
let score = 0;
let highScore = localStorage.getItem('highScore') || 0;
let gameRunning = false;
let backgroundSound = new Audio('backsound.mp3');
backgroundSound.loop = true;
let gameOverSound;

// Initialize high score display
highScoreElement.textContent = highScore;
// BERSIHKAN ULALR
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
// gambar ular
    ctx.fillStyle = 'blue';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });
// gambar makanan
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}
// update posisi ular
function update() {
    if (!gameRunning) return;
    const head = {...snake[0]};
    switch(direction) {
        case "up": head.y--; break;
        case "down": head.y++; break;
        case "left": head.x--; break;
        case "right": head.x++; break;
    }
    snake.unshift(head);
// cek makan makanan
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreElement.textContent = score;
        const eatSound = new Audio('eat.mp3');
        eatSound.play();
        placeFood();
    } else {
        snake.pop();
    }
// cek tabrakan
    if (head.x < 0 || head.x >= gridwidth || head.y < 0 || head.y >= gridheight || snake.slice(1).some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver();
        return;
    }
}
// tempatkan makanan di posisi acak
function placeFood() {
    food = {    
        x: Math.floor(Math.random() * gridwidth),
        y: Math.floor(Math.random() * gridheight)
    };  
    // pastikan makanan tidak ditempatkan di atas ular
    while (snake.some(segment => segment.x === food.x && segment.y === food.y)) {
        food = {    
            x: Math.floor(Math.random() * gridwidth),
            y: Math.floor(Math.random() * gridheight)
        };  
    }
}
// akhiri permainan
function gameOver() {
    gameRunning = false;
    backgroundSound.pause();
    backgroundSound.currentTime = 0;
    gameOverSound = new Audio('gameover.mp3');
    gameOverSound.play();
    gameOverElement.style.display = 'block';
    gameOverElement.textContent = `Game Over! Skor Anda: ${score}. Tekan tombol restart untuk bermain lagi.`;
    // Update high score
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('highScore', highScore);
        highScoreElement.textContent = highScore;
    }
    // Show restart button
    restartButton.style.display = 'inline';
}
// kontrol ular
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case "ArrowUp": if (direction !== "down") direction = "up"; break;
        case "ArrowDown": if (direction !== "up") direction = "down"; break;
        case "ArrowLeft": if (direction !== "right") direction = "left"; break;
        case "ArrowRight": if (direction !== "left") direction = "right"; break;
    }
});
// loop permainan
function gameLoop() {
    if (gameRunning) {
        update();
        draw();
        setTimeout(gameLoop, 100);
    }
}
function startGame() {
    gameRunning = true;
    backgroundSound.play();
    placeFood();
    draw();
    gameLoop();
    // Hide start button after starting
    startButton.style.display = 'none';
}

function resetGame() {
    if (gameOverSound) {
        gameOverSound.pause();
        gameOverSound.currentTime = 0;
    }
    snake = [{x: Math.floor(gridwidth / 2), y: Math.floor(gridheight / 2)}];
    direction = "right";
    score = 0;
    scoreElement.textContent = score;
    gameRunning = true;
    gameOverElement.style.display = 'none';
    backgroundSound.play();
    placeFood();
    draw();
    gameLoop();
    // Hide restart button after reset
    restartButton.style.display = 'none';
}
// fungsi restartbutton
