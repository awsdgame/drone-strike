const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
canvas.width = 800;
canvas.height = 600;

let keys = {};
document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

class Drone {
  constructor() {
    this.x = canvas.width / 2;
    this.y = canvas.height / 2;
    this.size = 15;
    this.speed = 4;
  }
  update() {
    if (keys["ArrowUp"] || keys["w"]) this.y -= this.speed;
    if (keys["ArrowDown"] || keys["s"]) this.y += this.speed;
    if (keys["ArrowLeft"] || keys["a"]) this.x -= this.speed;
    if (keys["ArrowRight"] || keys["d"]) this.x += this.speed;
    this.x = Math.max(this.size, Math.min(canvas.width - this.size, this.x));
    this.y = Math.max(this.size, Math.min(canvas.height - this.size, this.y));
  }
  draw() {
    ctx.fillStyle = "cyan";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

class Missile {
  constructor() {
    this.x = Math.random() < 0.5 ? 0 : canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = 10;
    this.speed = 2;
  }
  update(drone) {
    let dx = drone.x - this.x;
    let dy = drone.y - this.y;
    let dist = Math.hypot(dx, dy);
    this.x += (dx / dist) * this.speed;
    this.y += (dy / dist) * this.speed;
  }
  draw() {
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

let drone = new Drone();
let missiles = [];
let gameOver = false;
let startTime = Date.now();
let score = 0;

function resetGame() {
  drone = new Drone();
  missiles = [];
  gameOver = false;
  startTime = Date.now();
}

function checkCollision(drone, missile) {
  let dx = drone.x - missile.x;
  let dy = drone.y - missile.y;
  return Math.hypot(dx, dy) < drone.size + missile.size;
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!gameOver) {
    drone.update();
    drone.draw();

    if (Math.random() < 0.02) missiles.push(new Missile());

    for (let m of missiles) {
      m.update(drone);
      m.draw();
      if (checkCollision(drone, m)) gameOver = true;
    }

    score = Math.floor((Date.now() - startTime) / 1000);
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Time Survived: " + score + "s", 10, 25);
  } else {
    ctx.fillStyle = "red";
    ctx.font = "40px Arial";
    ctx.fillText("GAME OVER", canvas.width / 2 - 120, canvas.height / 2);
    ctx.font = "20px Arial";
    ctx.fillText("Press R to Restart", canvas.width / 2 - 80, canvas.height / 2 + 40);

    if (keys["r"] || keys["R"]) resetGame();
  }

  requestAnimationFrame(gameLoop);
}

gameLoop();
