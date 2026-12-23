
const player = document.getElementById("player");
const obstacle = document.getElementById("obstacle");
const coin = document.getElementById("coin");
const scoreText = document.getElementById("score");
const gameOver = document.getElementById("gameOver");

let lane = 1;
let score = 0;
let obstacleY = -60;
let coinY = -150;
let running = true;
let jumping = false;
let sliding = false;

const lanes = [45, 135, 225];

function updatePlayer() {
    player.style.left = lanes[lane] + "px";
}

function moveLeft() {
    if (!running) return;
    lane = Math.max(0, lane - 1);
    updatePlayer();
}

function moveRight() {
    if (!running) return;
    lane = Math.min(2, lane + 1);
    updatePlayer();
}

function jump() {
    if (!running || jumping) return;

    jumping = true;
    player.style.bottom = "120px";

    setTimeout(() => {
        player.style.bottom = "25px";
        jumping = false;
    }, 600);
}

function slide() {
    if (!running || sliding) return;

    sliding = true;
    player.style.fontSize = "28px";

    setTimeout(() => {
        player.style.fontSize = "45px";
        sliding = false;
    }, 600);
}

function gameLoop() {
    if (!running) return;

    obstacleY += 5;
    coinY += 4;

    obstacle.style.top = obstacleY + "px";
    coin.style.top = coinY + "px";

    if (obstacleY > 420) {
        obstacleY = -60;
        obstacle.style.left =
            lanes[Math.floor(Math.random() * 3)] + "px";
        score += 10;
    }

    if (coinY > 420) {
        coinY = -200;
        coin.style.left =
            lanes[Math.floor(Math.random() * 3)] + "px";
    }

    // Obstacle collision
    let playerRect = player.getBoundingClientRect();
    let obstacleRect = obstacle.getBoundingClientRect();

    if (
        playerRect.left < obstacleRect.right &&
        playerRect.right > obstacleRect.left &&
        playerRect.top < obstacleRect.bottom &&
        playerRect.bottom > obstacleRect.top &&
        !jumping
    ) {
        endGame();
        return;
    }

    // Coin collection
    let coinRect = coin.getBoundingClientRect();

    if (
        playerRect.left < coinRect.right &&
        playerRect.right > coinRect.left &&
        playerRect.top < coinRect.bottom &&
        playerRect.bottom > coinRect.top
    ) {
        score += 20;
        coinY = -200;
    }

    scoreText.innerText = "Score: " + score;

    requestAnimationFrame(gameLoop);
}

function endGame() {
    running = false;
    gameOver.style.display = "flex";
}

function restartGame() {
    score = 0;
    lane = 1;
    obstacleY = -60;
    coinY = -150;
    jumping = false;
    sliding = false;
    running = true;

    player.style.bottom = "25px";
    player.style.fontSize = "45px";

    updatePlayer();

    obstacle.style.left = lanes[1] + "px";
    coin.style.left = lanes[0] + "px";

    gameOver.style.display = "none";

    gameLoop();
}

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") moveLeft();
    if (e.key === "ArrowRight") moveRight();
    if (e.key === "ArrowUp" || e.key === " ") jump();
    if (e.key === "ArrowDown") slide();
});

updatePlayer();
gameLoop();
