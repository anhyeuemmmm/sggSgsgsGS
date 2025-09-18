const heartGroup = document.getElementById("heartGroup");
const imgUrls = [
  "img/Anh (1).jpg", "img/Anh (2).jpg", "img/Anh (3).jpg", "img/Anh (4).jpg",
  "img/Anh (5).jpg", "img/Anh (6).jpg", "img/Anh (7).jpg", "img/Anh (8).jpg",
  "img/Anh (9).jpg", "img/Anh (10).jpg", "img/Anh (11).jpg", "img/Anh (12).jpg",
  "img/Anh (13).jpg", "img/Anh (14).jpg", "img/Anh (15).jpg", "img/Anh (16).jpg",
  // 👉 thêm link ảnh của bạn vào đây
];

/* tạo điểm trái tim */
const heartPoints = [];
const scale = 16;
const imgSize = 70;
for (let t = 0; t < Math.PI * 2; t += 0.25) {
  const x = 16 * Math.sin(t) ** 3;
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  heartPoints.push({ x, y });
}

/* hiển thị ảnh */
heartPoints.forEach((point, i) => {
  setTimeout(() => {
    const img = document.createElement("img");
    img.src = imgUrls[i % imgUrls.length];
    img.style.left = `calc(50% + ${point.x * scale}px - 30px)`;
    img.style.top = `calc(50% - ${point.y * scale}px - 30px)`;
    heartGroup.appendChild(img);
    setTimeout(() => img.classList.add("show"), 50);
  }, i * 200); // delay mỗi ảnh
});

/* nền sao */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = [];
  for (let i = 0; i < 150; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5,
      d: Math.random() * 0.5
    });
  }
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  ctx.beginPath();
  for (let s of stars) {
    ctx.moveTo(s.x, s.y);
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2, true);
  }
  ctx.fill();
  updateStars();
}
  // vẽ sao băng
  drawMeteors();

function updateStars() {
  for (let s of stars) {
    s.y += s.d;
    if (s.y > canvas.height) {
      s.y = 0;
      s.x = Math.random() * canvas.width;
    }
  }
}

function animateStars() {
  drawStars();
  requestAnimationFrame(animateStars);
}

window.addEventListener("resize", resize);
resize();
animateStars();

/* ------------------ SAO BĂNG ------------------ */
let meteors = [];

function createMeteor() {
  const startX = Math.random() * canvas.width;
  const startY = Math.random() * (canvas.height / 2); // chỉ rơi từ nửa trên
  const speed = 4 + Math.random() * 4;
  meteors.push({
    x: startX,
    y: startY,
    vx: -speed,  // bay chéo sang trái
    vy: speed,   // bay chéo xuống
    length: 80 + Math.random() * 100,
    opacity: 1
  });
}

// tạo sao băng ngẫu nhiên mỗi 2–5s
setInterval(() => {
  createMeteor();
}, 2000 + Math.random() * 3000);

function drawMeteors() {
  for (let i = meteors.length - 1; i >= 0; i--) {
    let m = meteors[i];
    ctx.beginPath();
    const grad = ctx.createLinearGradient(m.x, m.y, m.x + m.vx * m.length, m.y + m.vy * m.length);
    grad.addColorStop(0, `rgba(255,255,255,${m.opacity})`);
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.moveTo(m.x, m.y);
    ctx.lineTo(m.x + m.vx * m.length, m.y + m.vy * m.length);
    ctx.stroke();

    // update vị trí
    m.x += m.vx;
    m.y += m.vy;
    m.opacity -= 0.01;

    // remove nếu mờ hẳn hoặc ra ngoài màn hình
    if (m.opacity <= 0 || m.x < -200 || m.y > canvas.height + 200) {
      meteors.splice(i, 1);
    }
  }
}

/* ------------------ CHỮ RƠI ------------------ */
const fallingTextContainer = document.getElementById("fallingText");
const messages = ["❤️", "Yêu em", "Anh nhớ em", "💖", "Mãi bên nhau"];

function createFallingText() {
  const span = document.createElement("span");
  span.classList.add("falling");
  span.innerText = messages[Math.floor(Math.random() * messages.length)];
  span.style.left = Math.random() * 100 + "vw";
  span.style.fontSize = 16 + Math.random() * 24 + "px";
  span.style.animationDuration = 3 + Math.random() * 4 + "s";
  fallingTextContainer.appendChild(span);

  setTimeout(() => {
    span.remove();
  }, 8000);
}

setInterval(createFallingText, 500);