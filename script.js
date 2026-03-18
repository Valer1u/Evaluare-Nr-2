const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('scoreVal');

canvas.width = 800;
canvas.height = 500;

// 1. IMPORTAREA GRAFICII - Folosim local player.jfif
const playerImg = new Image();
playerImg.src = 'assets/player.jfif';

// Adăugare font custom și elemente decorative
const starArray = [];
let particleArray = [];

// 2. DEFINIREA OBIECTELOR PRINCIPALE (Clase - OOP)
class Player {
    constructor() {
        this.x = 50;
        this.y = canvas.height / 2;
        this.width = 50;
        this.height = 50;
        this.speed = 5;
        this.angle = 0;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        ctx.rotate(this.angle);
        ctx.drawImage(playerImg, -this.width / 2, -this.height / 2, this.width, this.height);
        ctx.restore();
    }

    update() {
        // Animație de rotație când se mișcă
        if (Math.abs(this.angle) > 0) {
            this.angle *= 0.9;
        }
    }
}

class Obstacle {
    constructor() {
        this.x = canvas.width;
        this.y = Math.random() * (canvas.height - 40);
        this.size = 40;
        this.speed = 3 + Math.random() * 4;
        this.rotation = 0;
    }

    update() {
        this.x -= this.speed;
        this.rotation += 0.05;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x + this.size / 2, this.y + this.size / 2);
        ctx.rotate(this.rotation);
        
        // Gradient pentru efect mai frumos
        const gradient = ctx.createLinearGradient(-this.size / 2, -this.size / 2, this.size / 2, this.size / 2);
        gradient.addColorStop(0, "#ff4d4d");
        gradient.addColorStop(1, "#cc0000");
        
        ctx.fillStyle = gradient;
        ctx.shadowBlur = 15;
        ctx.shadowColor = "rgba(255, 77, 77, 0.8)";
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.shadowBlur = 0;
        
        ctx.restore();
    }
}

class PowerUp {
    constructor() {
        this.x = canvas.width;
        this.y = Math.random() * (canvas.height - 30);
        this.size = 30;
        this.speed = 2;
        this.pulse = 0;
    }

    update() {
        this.x -= this.speed;
        this.pulse += 0.05;
    }

    draw() {
        const scale = 1 + Math.sin(this.pulse) * 0.1;
        
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        
        // Stea mică pentru PowerUp
        ctx.fillStyle = "#FFD700";
        ctx.shadowBlur = 20;
        ctx.shadowColor = "rgba(255, 215, 0, 0.8)";
        
        // Desenare stea
        this.drawStar(0, 0, 5, this.size / 2, this.size / 4);
        
        ctx.shadowBlur = 0;
        ctx.restore();
    }

    drawStar(cx, cy, spikes, outerRadius, innerRadius) {
        let rot = Math.PI / 2 * 3;
        let step = Math.PI / spikes;
        
        ctx.beginPath();
        ctx.moveTo(cx, cy - outerRadius);
        
        for (let i = 0; i < spikes; i++) {
            ctx.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
            rot += step;
            ctx.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius);
            rot += step;
        }
        
        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        ctx.fill();
    }
}

class Star {
    constructor(x, y) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || Math.random() * canvas.height;
        this.size = Math.random() * 1.5;
        this.opacity = Math.random() * 0.5 + 0.5;
    }

    draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }

    twinkle() {
        this.opacity += (Math.random() - 0.5) * 0.05;
        if (this.opacity < 0.3) this.opacity = 0.3;
        if (this.opacity > 1) this.opacity = 1;
    }
}

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 8;
        this.vy = (Math.random() - 0.5) * 8;
        this.life = 1;
        this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.1; // Gravitație
        this.life -= 0.02;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.life;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

// STATE VARIABILE
let player = new Player();
let obstacles = [];
let powerUps = [];
let score = 0;
let gameRunning = false;
let level = 1;
let highScore = localStorage.getItem('highScore') || 0;

// Inițializare stele pentru fundal
function initStars() {
    starArray.length = 0;
    for (let i = 0; i < 80; i++) {
        starArray.push(new Star());
    }
}

initStars();

// 3. ANIMAȚIA PRINCIPALĂ - RequestAnimationFrame pentru rata cadrelor
function animate() {
    if (!gameRunning) return;

    // Fundal cu gradient
    const gradientBg = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradientBg.addColorStop(0, "#0b0e14");
    gradientBg.addColorStop(1, "#1a1f2e");
    ctx.fillStyle = gradientBg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Desenare și animare stele
    starArray.forEach(star => {
        star.twinkle();
        star.draw();
    });

    // Desenare și update player
    player.update();
    player.draw();

    // Update și desenare obstacole
    obstacles.forEach((obs, index) => {
        obs.update();
        obs.draw();

        // Detecție Coliziune cu obstacole
        if (collisionDetection(player, obs)) {
            endGame();
        }

        // Eliminare obstacole ieșite din ecran
        if (obs.x + obs.size < 0) {
            obstacles.splice(index, 1);
            score++;
            updateLevel();
            scoreElement.innerText = score;
        }
    });

    // Update și desenare PowerUps
    powerUps.forEach((pup, index) => {
        pup.update();
        pup.draw();

        // Detecție coliziune cu PowerUp
        if (player.x < pup.x + pup.size &&
            player.x + player.width > pup.x &&
            player.y < pup.y + pup.size &&
            player.y + player.height > pup.y) {
            
            // Efect de particule
            for (let i = 0; i < 10; i++) {
                particleArray.push(new Particle(pup.x, pup.y));
            }
            
            score += 5;
            powerUps.splice(index, 1);
            scoreElement.innerText = score;
        }

        if (pup.x + pup.size < 0) {
            powerUps.splice(index, 1);
        }
    });

    // Update și desenare particule
    particleArray.forEach((particle, index) => {
        particle.update();
        particle.draw();
        if (particle.life <= 0) {
            particleArray.splice(index, 1);
        }
    });

    // Afișare nivel
    ctx.fillStyle = "#00d4ff";
    ctx.font = "bold 18px Arial";
    ctx.fillText(`Level: ${level}`, canvas.width - 150, 30);

    requestAnimationFrame(animate);
}

// FUNCȚIE DETECȚIE COLIZIUNE
function collisionDetection(rect1, rect2) {
    return rect1.x < rect2.x + rect2.size &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.size &&
           rect1.y + rect1.height > rect2.y;
}

// 4. UTILIZAREA setTimeout și setInterval - Spawn obstacole
function spawnObstacles() {
    if (gameRunning) {
        obstacles.push(new Obstacle());
        let nextSpawn = Math.max(500, 2000 - (score * 10) - (level * 100));
        setTimeout(spawnObstacles, nextSpawn);
    }
}

// 5. UTILIZAREA setInterval - Spawn PowerUps ocazional
let powerUpInterval;
function startPowerUpSpawn() {
    powerUpInterval = setInterval(() => {
        if (gameRunning && Math.random() < 0.3) {
            powerUps.push(new PowerUp());
        }
    }, 3000);
}

function updateLevel() {
    const newLevel = Math.floor(score / 10) + 1;
    if (newLevel > level) {
        level = newLevel;
        // Efect vizual pentru level up
        for (let i = 0; i < 20; i++) {
            particleArray.push(new Particle(canvas.width / 2, canvas.height / 2));
        }
    }
}

// CONTROL TASTATURĂ - Mișcare player cu animație
window.addEventListener('keydown', (e) => {
    if (gameRunning) {
        if (e.key === 'ArrowUp' && player.y > 0) {
            player.y -= 20;
            player.angle = -0.2;
        }
        if (e.key === 'ArrowDown' && player.y < canvas.height - player.height) {
            player.y += 20;
            player.angle = 0.2;
        }
    }
});

// CONTROL MOUSE
canvas.addEventListener('mousemove', (e) => {
    if (gameRunning) {
        const rect = canvas.getBoundingClientRect();
        const mouseY = e.clientY - rect.top;
        player.y = Math.max(0, Math.min(mouseY - player.height / 2, canvas.height - player.height));
    }
});

// FUNCȚII START/END JOC
function startGame() {
    gameRunning = true;
    score = 0;
    level = 1;
    obstacles = [];
    powerUps = [];
    particleArray = [];
    player = new Player();
    scoreElement.innerText = score;
    document.querySelector('button').disabled = true;
    document.getElementById('startBtn').textContent = 'Joc în progres...';
    
    animate();
    spawnObstacles();
    startPowerUpSpawn();
}

function endGame() {
    gameRunning = false;
    clearInterval(powerUpInterval);
    
    // Salvare high score
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('highScore', highScore);
    }
    
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = "#ff4d4d";
    ctx.font = "bold 40px Arial";
    ctx.textAlign = "center";
    ctx.fillText("JOC ÎNCHEIAT!", canvas.width / 2, canvas.height / 2 - 40);
    
    ctx.fillStyle = "#00d4ff";
    ctx.font = "24px Arial";
    ctx.fillText(`Scor: ${score}`, canvas.width / 2, canvas.height / 2 + 10);
    ctx.fillText(`Level: ${level}`, canvas.width / 2, canvas.height / 2 + 45);
    ctx.fillText(`Best Score: ${highScore}`, canvas.width / 2, canvas.height / 2 + 80);
    
    document.querySelector('button').disabled = false;
    document.getElementById('startBtn').textContent = 'Start Joc';
}

// Iniție - playerImg sa se încarce din fisier local
playerImg.onload = function() {
    console.log('Player image loaded successfully');
};

playerImg.onerror = function() {
    console.log('Could not load player image, using fallback');
};