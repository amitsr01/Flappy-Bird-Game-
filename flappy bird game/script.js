const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Game variables
let birdY = 200, velocity = 0, gravity = 0.25, jump = -4.5;
let score = 0, frames = 0;
let pipes = [];

function draw() {
    // Background and Bird
    ctx.fillStyle = "#70c5ce";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    velocity += gravity;
    birdY += velocity;
    ctx.fillStyle = "yellow";
    ctx.fillRect(50, birdY, 20, 20);

    // Pipe generation
    if (frames % 100 === 0) {
        pipes.push({ x: 320, y: Math.random() * 200 + 50 });
    }

    // Pipe movement and collision
    for (let i = 0; i < pipes.length; i++) {
        pipes[i].x -= 2;
        ctx.fillStyle = "green";
        ctx.fillRect(pipes[i].x, 0, 40, pipes[i].y);
        ctx.fillRect(pipes[i].x, pipes[i].y + 120, 40, 480);

        // Check collision
        if (50 + 20 > pipes[i].x && 50 < pipes[i].x + 40 && 
           (birdY < pipes[i].y || birdY + 20 > pipes[i].y + 120)) {
            location.reload(); // Game Over
        }
        
        if (pipes[i].x === 50) score++;
    }

    frames++;
    requestAnimationFrame(draw);
}

document.addEventListener("keydown", () => velocity = jump);
draw();