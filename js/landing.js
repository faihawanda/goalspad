const cards = document.querySelectorAll(".card");

// ANIMASI NAVBAR
setInterval(slideUpSoft, 3000);

window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");

  if (window.scrollY > 40) {
    nav.classList.add("shrink");
  } else {
    nav.classList.remove("shrink");
  }
});

// TEXT SLIDE HERO
const texts = ["Stay Organize.", "Achieve More.", "Stay Focused."];
let index = 0;

function slideUpSoft() {
    const el = document.getElementById("slide-text");

    // ANIMASI KELUAR 
    el.style.transition = "transform 0.4s ease, opacity 0.4s ease";
    el.style.transform = "translateY(15px)";
    el.style.opacity = "0";

    setTimeout(() => {
        // ganti teks
        index = (index + 1) % texts.length;
        el.textContent = texts[index];

        // reset posisi sebelum masuk
        el.style.transition = "none";
        el.style.transform = "translateY(-15px)";

        requestAnimationFrame(() => {
            // ANIMASI MASUK (0.4 detik)
            el.style.transition = "transform 0.4s ease, opacity 0.4s ease";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        });

    }, 400); // waktu animasi keluar
}

setInterval(slideUpSoft, 3000);

// ANIMASI ILLUSTRASI HERO
document.querySelectorAll('.magnet').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = "translate(0,0)";
  });
});

// ANIMASI JUDUL (TEXT-ANIMATE)
const text = document.querySelector(".text-animate");
const letters = text.innerText.split("");

text.innerHTML = letters
  .map((letter, i) => `<span style="animation-delay:${i * 0.05}s">${letter}</span>`)
  .join("");

// ANIMASI TESTIMONIALS SECTION
cards.forEach((c, i) => {
  c.style.opacity = 0;
  c.style.transform = "translateY(20px)";
  setTimeout(() => {
    c.style.transition = "0.5s";
    c.style.opacity = 1;
    c.style.transform = "translateY(0)";
  }, i * 150);
 });