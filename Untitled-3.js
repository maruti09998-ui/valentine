const btnNo = document.getElementById("btn-no");
const btnYes = document.getElementById("btn-yes");
const card = document.getElementById("card");
const yesCard = document.getElementById("card-yes");
const heartsBg = document.getElementById("hearts-bg");

let noClickCount = 0;

btnNo.addEventListener("mouseover", moveNoButton);
btnNo.addEventListener("click", moveNoButton);

btnYes.addEventListener("click", () => {
  card.classList.add("card-hidden");
  yesCard.classList.remove("card-hidden");
  spawnYesBurst();
});

function moveNoButton() {
  noClickCount++;

  const rect = btnNo.getBoundingClientRect();
  const pageRect = document.body.getBoundingClientRect();

  const maxX = window.innerWidth - rect.width - 40;
  const maxY = window.innerHeight - rect.height - 80;

  const randX = Math.random() * maxX;
  const randY = Math.random() * maxY;

  btnNo.style.position = "fixed";
  btnNo.style.left = `${randX}px`;
  btnNo.style.top = `${randY}px`;

  const scale = Math.max(0.4, 1 - noClickCount * 0.08);
  btnNo.style.transform = `scale(${scale})`;

  if (noClickCount > 6) {
    btnNo.textContent = "Okay fine 😭";
  }
}

/* create floating hearts background */
function spawnHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "❤";

  const startX = Math.random() * window.innerWidth;
  const delay = Math.random() * 4;

  heart.style.left = `${startX}px`;
  heart.style.bottom = "-40px";
  heart.style.animationDelay = `${delay}s`;
  heart.style.fontSize = `${16 + Math.random() * 12}px`;
  heart.style.opacity = 0.7 + Math.random() * 0.3;

  heartsBg.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 9000);
}

setInterval(spawnHeart, 700);

function spawnYesBurst() {
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "❤";

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    heart.style.left = `${centerX}px`;
    heart.style.top = `${centerY}px`;
    heart.style.animation = "float-up 1.6s ease-out forwards";
    heart.style.fontSize = `${18 + Math.random() * 10}px`;

    heartsBg.appendChild(heart);

    const angle = (Math.PI * 2 * i) / 18;
    const offsetX = Math.cos(angle) * 150;
    const offsetY = Math.sin(angle) * 150;

    const anim = heart.animate(
      [
        { transform: "translate(0, 0) scale(1)", opacity: 1 },
        {
          transform: `translate(${offsetX}px, ${offsetY}px) scale(0.2)`,
          opacity: 0,
        },
      ],
      {
        duration: 1600,
        easing: "ease-out",
      }
    );

    anim.onfinish = () => heart.remove();
  }
}
