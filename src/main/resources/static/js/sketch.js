let myColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
let strokes = [];

function setup() {
    createCanvas(800, 500);
    background(255);
    document.getElementById("colorText").style.color = myColor;
    document.getElementById("colorText").textContent = myColor;

    document.getElementById("clearButton").addEventListener("click", clearBoard);
    setInterval(fetchStrokes, 500);
}

function draw() {
    if (mouseIsPressed) {
        const strokeData = { x: mouseX, y: mouseY, color: myColor };
        strokes.push(strokeData);
        drawStroke(strokeData);
        sendStroke(strokeData);
    }
}

function drawStroke(s) {
    fill(s.color);
    stroke(s.color);
    ellipse(s.x, s.y, 8, 8);
}

function sendStroke(strokeData) {
    fetch("/api/board/stroke", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(strokeData)
    }).catch(err => console.error("Error enviando trazo:", err));
}

function fetchStrokes() {
    fetch("/api/board/strokes")
        .then(res => res.json())
        .then(data => {
            background(255);
            data.forEach(drawStroke);
        })
        .catch(() => {});
}

function clearBoard() {
    fetch("/api/board/clear", { method: "DELETE" })
        .then(() => {
            background(255);
        });
}
