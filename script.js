function filterProjects(category) {
    const cards = document.querySelectorAll('.project-card');
    const buttons = document.querySelectorAll('.filter-btn');

    // Buton aktiflik durumu
    buttons.forEach(btn => {
        btn.classList.remove('active');

        if (category === 'all' && btn.innerText === 'Tümü') {
            btn.classList.add('active');
        }

        if (btn.innerText.toLowerCase() === category) {
            btn.classList.add('active');
        }
    });

    // Kart filtreleme
    cards.forEach(card => {
        if (category === 'all') {
            card.style.display = 'block';
            card.style.opacity = '1';
        } else {
            if (card.classList.contains(category)) {
                card.style.display = 'block';
                card.style.opacity = '1';
            } else {
                card.style.display = 'none';
                card.style.opacity = '0';
            }
        }
    });
}

/* ===== DARK MODE (TEK SİSTEM) ===== */
const toggleBtn = document.getElementById("darkModeToggle");

// Sistem temasını kontrol et
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

// Sayfa açılışında tema yükle
if (
    localStorage.getItem("theme") === "dark" ||
    (!localStorage.getItem("theme") && systemDark)
) {
    document.body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️";
} else {
    toggleBtn.textContent = "🌙";
}

// Toggle event (SADECE 1 KEZ)
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        toggleBtn.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        toggleBtn.textContent = "🌙";
    }
});
const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.03)
        `;

        // glow pozisyonu
        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);
    });


    card.addEventListener("mouseleave", () => {
        card.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            scale(1)
        `;
    });
});
const text = "Backend geliştirici | Python • C# • Web teknolojileri | Sürekli öğrenen bir yazılımcı";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}

window.addEventListener("DOMContentLoaded", typeWriter);
const texts = [
    "Backend Developer | Python • C# • Web",
    "API sistemleri geliştiriyorum...",
    "Otomasyon & veri işleme üzerine çalışıyorum...",
    "Clean code & performans odaklı yazılım",
    "Sürekli öğrenen bir geliştirici 🚀"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

const speed = 60;
const pause = 1200;

function typeLoop() {
    const currentText = texts[textIndex];
    const display = document.getElementById("typewriter");

    if (!display) return;

    if (!isDeleting) {
        display.innerHTML = currentText.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeLoop, pause);
            return;
        }
    } else {
        display.innerHTML = currentText.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
        }
    }

    setTimeout(typeLoop, isDeleting ? 30 : speed);
}

window.addEventListener("DOMContentLoaded", typeLoop);