const canvas = document.getElementById('dinoCanvas');
const ctx = canvas.getContext('2d');
const wasted = document.getElementById('wasted');
const deathSound = document.getElementById('death-sound');

const heroImg = new Image();
heroImg.src = './images/trevor-game.jpg';

const enemyImg = new Image();
enemyImg.src = './images/steve-game.png';

let score = 0;
let isGameOver = false;

// Игрок
const hero = {
    x: 50, y: 150,
    width: 50, height: 50,
    dy: 0, jumpForce: 12, gravity: 0.6,
    grounded: false
};

// Препятствия
const obstacles = [];
let spawnTimer = 0;

function jump() {
    if (hero.grounded && !isGameOver) {
        hero.dy = -hero.jumpForce;
        hero.grounded = false;
    }
}

// Настройка прыжка на пробел
window.addEventListener('keydown', (e) => { if (e.code === "Space") jump(); });
document.getElementById('start-btn').onclick = () => location.reload();

function update() {
    if (isGameOver) return;

    // Гравитация и прыжок
    hero.dy += hero.gravity;
    hero.y += hero.dy;

    if (hero.y + hero.height > canvas.height) {
        hero.y = canvas.height - hero.height;
        hero.dy = 0;
        hero.grounded = true;
    }

    // Создание врагов
    spawnTimer++;
    if (spawnTimer > 100) {
        obstacles.push({ x: canvas.width, y: 150, width: 40, height: 50 });
        spawnTimer = 0;
    }

    // Движение врагов и столкновения
    obstacles.forEach((obs, index) => {
        obs.x -= 6;

        // Проверка столкновения
        if (hero.x < obs.x + obs.width &&
            hero.x + hero.width > obs.x &&
            hero.y < obs.y + obs.height &&
            hero.y + hero.height > obs.y) {
            endGame();
        }

        if (obs.x + obs.width < 0) {
            obstacles.splice(index, 1);
            score++;
            document.getElementById('score').innerText = `SCORE: ${score}`;
        }
    });

    draw();
    requestAnimationFrame(update);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Рисуем дорогу (линия)
    ctx.strokeStyle = "#555";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 198); ctx.lineTo(800, 198); ctx.stroke();

    // Герой
    ctx.drawImage(heroImg, hero.x, hero.y, hero.width, hero.height);

    // Враги
    obstacles.forEach(obs => {
        ctx.drawImage(enemyImg, obs.x, obs.y, obs.width, obs.height);
    });
}

function endGame() {
    isGameOver = true;
    deathSound.play();
    wasted.style.display = 'block';
}

update();
