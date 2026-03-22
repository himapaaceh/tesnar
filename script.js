// Tunggu sampai HTML siap
document.addEventListener("DOMContentLoaded", () => {

    // Ambil elemen
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    // Cek kalau elemen ada (biar tidak error)
    if (hamburger && navMenu) {

        // Klik hamburger → buka/tutup menu
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        // Klik menu → otomatis tutup (khusus mobile)
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });

    }

});






// animasi scroll muncul
const cards = document.querySelectorAll(".news-card");

window.addEventListener("scroll", () => {

    const triggerBottom = window.innerHeight * 0.85;

    cards.forEach(card => {
        const boxTop = card.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });

});



document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".news-card");

    const showOnScroll = () => {
        const trigger = window.innerHeight * 0.85;

        cards.forEach(card => {
            const top = card.getBoundingClientRect().top;

            if (top < trigger) {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            }
        });
    };

    window.addEventListener("scroll", showOnScroll);
    showOnScroll();

});




document.addEventListener("DOMContentLoaded", () => {

    const images = document.querySelectorAll(".gallery-grid img");
    const lightbox = document.querySelector(".lightbox");
    const lightboxImg = document.querySelector(".lightbox-img");
    const closeBtn = document.querySelector(".close");

    images.forEach(img => {
        img.addEventListener("click", () => {
            lightbox.style.display = "flex";
            lightboxImg.src = img.src;
        });
    });

    closeBtn.addEventListener("click", () => {
        lightbox.style.display = "none";
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target !== lightboxImg) {
            lightbox.style.display = "none";
        }
    });

});







document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector(".contact-form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        alert("Pesan berhasil dikirim! ✅");

        form.reset();
    });

});






function cardReact(card) {
  const reaction = card.querySelector('.reaction');
  reaction.classList.add('animate');

  // Hapus class animate setelah animasi selesai
  setTimeout(() => {
    reaction.classList.remove('animate');
  }, 400);
}






function readMore(card) {
  card.classList.add('clicked');
  setTimeout(() => {
    card.classList.remove('clicked');
  }, 300);
}








const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

cards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s ease";
    observer.observe(card);
});