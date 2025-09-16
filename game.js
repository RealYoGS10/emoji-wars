const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 400;

// Player
let player = { x: 200, y: 350, emoji: "😀" };

// Enemy
let enemy = { x: 200, y: 50, emoji: "👾" };

// Draw loop
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "40px Arial";
  ctx.fillText(player.emoji, player.x, player.y);
  ctx.fillText(enemy.emoji, enemy.x, enemy.y);
}

setInterval(draw, 1000 / 60);

// Controls
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") player.x -= 20;
  if (e.key === "ArrowRight") player.x += 20;
  if (e.key === " ") enemy.y += 20; // attack demo
});
