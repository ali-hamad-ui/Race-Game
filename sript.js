const gameArea = document.getElementById('gameArea');
const player = document.getElementById('player');
const scoreDisplay = document.getElementById('score');

let playerPos = 125;
let score = 0;
let obstacles = [];
let gameSpeed = 5;
let gameInterval;
let obstacleInterval;
let crashed = false;

// Move player
document.addEventListener('keydown', (e) => {
  if(crashed) return;
  if(e.key === 'ArrowLeft' && playerPos > 50){
    playerPos -= 70;
  }
  if(e.key === 'ArrowRight' && playerPos < 180){
    playerPos += 70;
  }
  player.style.left = playerPos + 'px';
});

// Create obstacle
function createObstacle() {
  if(crashed) return;
  const obstacle = document.createElement('div');
  obstacle.classList.add('obstacle');
  obstacle.textContent = '🚛';
  const lane = Math.floor(Math.random() * 3); // 3 lanes
  obstacle.style.left = 50 + lane * 70 + 'px';
  gameArea.appendChild(obstacle);
  obstacles.push(obstacle);
}

// Move obstacles
function moveObstacles() {
  obstacles.forEach((obs, index) => {
    obs.style.top = (obs.offsetTop + gameSpeed) + 'px';

    if(obs.offsetTop + 50 >= player.offsetTop &&
       obs.offsetTop <= player.offsetTop + 50 &&
       obs.offsetLeft === playerPos) {
      crash();
    }

    if(obs.offsetTop > 500){
      obs.remove();
      obstacles.splice(index, 1);
      if(!crashed){
        score++;
        scoreDisplay.textContent = 'Score: ' + score;
        if(score % 5 === 0) gameSpeed++;
      }
    }
  });
}

// Animate road
function animateRoad(){
  gameArea.style.backgroundPosition = `0px ${Date.now() % 40}px`;
}

// Game loop
function gameLoop() {
  moveObstacles();
  animateRoad();
}

// Crash function
function crash() {
  crashed = true;
  player.textContent = '💥';
  setTimeout(() => {
    restartGame();
  }, 1000); // restart after 1 second
}

// Start game
function startGame(){
  playerPos = 125;
  player.style.left = playerPos + 'px';
  player.textContent = '🚗';
  score = 0;
  scoreDisplay.textContent = 'Score: ' + score;
  obstacles.forEach(o => o.remove());
  obstacles = [];
  gameSpeed = 5;
  crashed = false;

  gameInterval = setInterval(gameLoop, 50);
  obstacleInterval = setInterval(createObstacle, 1500);
}

// Restart game
function restartGame(){
  clearInterval(gameInterval);
  clearInterval(obstacleInterval);
  startGame();
}

// Start immediately
startGame();