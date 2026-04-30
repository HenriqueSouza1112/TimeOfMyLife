const goals = [
  {
    name: "Passar no Vestibular",
    image: "imagens/vestibular.jpg",
    targetDate: "2026-11-01T00:00:00",
    startDate: "2026-04-29T00:00:00",
    quote: "Disciplina vence talento quando o talento não tem disciplina."
  },
  {
    name: "Tirar CNH",
    image: "imagens/cnh.jpg",
    targetDate: "2028-02-01T00:00:00",
    startDate: "2026-04-29T00:00:00",
    quote: "Direção certa vale mais que velocidade."
  },
  {
    name: "Ter Minha Empresa",
    image: "imagens/empresa.jpg",
    targetDate: "2032-01-01T00:00:00",
    startDate: "2027-01-01T00:00:00",
    quote: "Construir algo grande começa com pequenas decisões diárias."
  },
  {
    name: "Ser Pai",
    image: "imagens/pai.jpg",
    targetDate: "2037-01-01T00:00:00",
    startDate: "2027-01-01T00:00:00",
    quote: "E eu vou ver o Corinthians campeão da Libertadores na Neo Química Arena."
  }
];

const container = document.getElementById("goalsContainer");
const alertSound = document.getElementById("alertSound");

// Coloque o arquivo "hino-corinthians.mp3" na mesma pasta do projeto
alertSound.src = "hino-corinthians.mp3";
alertSound.load();

function createCards() {
  goals.forEach((goal, index) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${goal.image}" alt="${goal.name}" style="width:100%; height:220px; object-fit:cover; border-radius:16px; margin-bottom:16px; border:1px solid rgba(255,255,255,0.12); box-shadow:0 8px 20px rgba(0,0,0,0.25);" />
      <h2>${goal.name}</h2>
      <div class="date">Meta final: ${new Date(goal.targetDate).toLocaleDateString('pt-BR')}</div>

      <div class="timer" id="timer-${index}"></div>

      <div class="progress-bar">
        <div class="progress-fill" id="progress-${index}"></div>
      </div>

      <div class="progress-text" id="progressText-${index}"></div>
      <div class="quote">${goal.quote}</div>
    `;

    container.appendChild(card);
  });
}

function updateTimers() {
  const now = new Date().getTime();

  goals.forEach((goal, index) => {
    const target = new Date(goal.targetDate).getTime();
    const start = new Date(goal.startDate).getTime();
    const distance = target - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    const total = target - start;
    const passed = now - start;
    let progress = (passed / total) * 100;
    progress = Math.max(0, Math.min(progress, 100));

    document.getElementById(`timer-${index}`).innerHTML = `
      <div class="time-box"><strong>${days}</strong>Dias</div>
      <div class="time-box"><strong>${hours}</strong>Horas</div>
      <div class="time-box"><strong>${minutes}</strong>Minutos</div>
      <div class="time-box"><strong>${seconds}</strong>Segundos</div>
    `;

    document.getElementById(`progress-${index}`).style.width = `${progress}%`;
    document.getElementById(`progressText-${index}`).innerText = `Progresso: ${progress.toFixed(1)}%`;

    if (days === 30 && hours === 0 && minutes === 0 && seconds === 0) {
      alertSound.play();
    }
  });
}

function createParticles() {
  const canvas = document.createElement("canvas");
  canvas.id = "particles";
  canvas.style.position = "fixed";
  canvas.style.top = "0";
  canvas.style.left = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.zIndex = "-1";
  canvas.style.pointerEvents = "none";
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  let particlesArray = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 0.6 - 0.3;
      this.speedY = Math.random() * 0.6 - 0.3;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,255,255,0.6)";
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) {
    particlesArray.push(new Particle());
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach((particle) => {
      particle.update();
      particle.draw();
    });
    requestAnimationFrame(animateParticles);
  }

  animateParticles();
}

function showEasterEgg() {
  const egg = document.createElement("div");
  egg.innerHTML = "⚽ E eu vou ver o Corinthians campeão da Libertadores na Neo Química Arena ⚽";
  egg.style.position = "fixed";
  egg.style.bottom = "20px";
  egg.style.left = "50%";
  egg.style.transform = "translateX(-50%)";
  egg.style.padding = "14px 24px";
  egg.style.borderRadius = "16px";
  egg.style.background = "rgba(0,0,0,0.75)";
  egg.style.backdropFilter = "blur(10px)";
  egg.style.border = "1px solid rgba(255,255,255,0.2)";
  egg.style.fontSize = "1rem";
  egg.style.zIndex = "9999";
  egg.style.boxShadow = "0 0 20px rgba(0,255,255,0.2)";
  document.body.appendChild(egg);
}

function playStartSound() {
  alertSound.loop = true;
  alertSound.volume = 0.35;

  document.addEventListener("click", () => {
    const playPromise = alertSound.play();

    if (playPromise !== undefined) {
      playPromise.catch(() => {
        console.log("Clique novamente para liberar o áudio do hino.");
      });
    }
  });
}

showEasterEgg();
createParticles();
playStartSound();
createCards();
updateTimers();
setInterval(updateTimers, 1000);
