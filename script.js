/* =========================
    💌 APERTURA MEJORADA
========================= */
let letterOpened = false;

function openLetter() {
    if (letterOpened) return;
    letterOpened = true;

    const flap = document.querySelector(".flap");
    const letter = document.getElementById("letter");
    const envelope = document.querySelector(".envelope");

    // 1. DISPARAR CONFETTI INMEDIATAMENTE
    explodeConfetti(envelope);

    // 2. ABRIR SOLAPA
    flap.style.transform = "rotateX(180deg)";
    flap.style.transition = "transform 0.6s ease";
    
    // 3. MOVER SOBRE Y MOSTRAR CARTA
    setTimeout(() => {
        flap.style.zIndex = "0";
        envelope.classList.add("open-anim"); // El sobre baja
        
        // La carta aparece en el centro de la pantalla
        letter.classList.add("show");

        setTimeout(() => {
            document.getElementById("games-container").classList.remove("hidden");
        }, 1000);
    }, 300);
}

function explodeConfetti(env) {
    const rect = env.getBoundingClientRect();
    const colors = ["#ff4d6d", "#ff85a1", "#ffc8dd", "#ffb3c1", "#a2d2ff"];

    // Aumentamos la cantidad para que sea más festivo al abrirse
    for (let i = 0; i < 150; i++) {
        const conf = document.createElement("div");
        conf.className = "confetti";
        conf.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        // Salen desde la parte superior del sobre (donde se abre la solapa)
        conf.style.left = (rect.left + rect.width / 2) + "px";
        conf.style.top = (rect.top) + "px";
        
        const destX = (Math.random() - 0.5) * 800;
        const destY = (Math.random() - 0.7) * 500;
        
        conf.style.setProperty("--x", `${destX}px`);
        conf.style.setProperty("--y", `${destY}px`);
        
        document.body.appendChild(conf);
        setTimeout(() => conf.remove(), 3000);
    }
}

/* =========================
    🎮 TIC TAC TOE
========================= */
const board = document.getElementById("board");
const winnerText = document.getElementById("winner");
let scoreX = 0, scoreO = 0, current = "X", cells = [], gameOver = false;

if (board) {
    for (let i = 0; i < 9; i++) {
        cells.push("");
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.onclick = () => {
            if (cells[i] === "" && !gameOver) {
                cells[i] = current;
                cell.innerText = current;
                checkWinner();
                current = current === "X" ? "O" : "X";
            }
        };
        board.appendChild(cell);
    }
}

function checkWinner() {
    const combos = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (let combo of combos) {
        let [a, b, c] = combo;
        if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
            winnerText.innerText = `¡Ganó ${cells[a]}! 💖`;
            if (cells[a] === "X") scoreX++; else scoreO++;
            document.getElementById("scoreX").innerText = scoreX;
            document.getElementById("scoreO").innerText = scoreO;
            gameOver = true;
            setTimeout(resetGame, 2000);
            return;
        }
    }
    if (!cells.includes("")) { winnerText.innerText = "Empate"; setTimeout(resetGame, 2000); }
}

function resetGame() {
    cells.fill(""); gameOver = false; current = "X";
    winnerText.innerText = "";
    document.querySelectorAll(".cell").forEach(c => c.innerText = "");
}

/* =========================
    🎨 DIBUJO
========================= */
const canvas = document.getElementById("draw");
if (canvas) {
    const ctx = canvas.getContext("2d");
    let painting = false;

    // Set canvas size
    canvas.width = 800;  // larger for a “cuaderno” feel
    canvas.height = 600;

    // Make canvas border rounded
    canvas.style.border = "2px solid #aaa"; // optional border color
    canvas.style.borderRadius = "20px";      // rounded corners
    canvas.style.backgroundColor = "#ffffff"; // canvas background

    // Fill canvas with white background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Mouse events
    canvas.onmousedown = (e) => { painting = true; draw(e); };
    canvas.onmouseup = () => { painting = false; ctx.beginPath(); };
    canvas.onmousemove = (e) => { if (painting) draw(e); };

    // Draw function
    function draw(e) {
        const rect = canvas.getBoundingClientRect();
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.strokeStyle = document.getElementById("colorPicker").value;
        ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    }

    // Clear canvas and refill white
    window.clearCanvas = function() {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
}
