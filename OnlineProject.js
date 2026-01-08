document.addEventListener("DOMContentLoaded", () => {

    /* =======================
       HAMBURGER MENU
    ======================= */
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    /* =======================
       HERO COUNTERS
    ======================= */
    document.querySelectorAll(".stat h2").forEach(counter => {
        let start = 0;
        const end = +counter.dataset.count;
        const speed = 200;

        const update = () => {
            start += Math.ceil(end / speed);
            if (start < end) {
                counter.innerText = start;
                setTimeout(update, 20);
            } else {
                counter.innerText = end + "+";
            }
        };
        update();
    });

    /* =======================
       TRUSTED COUNTERS
    ======================= */
    const statCounters = document.querySelectorAll(".stat-box h2");

    const startCounter = (counter) => {
        const target = +counter.dataset.target;
        let count = 0;
        const speed = target / 200;

        const update = () => {
            count += speed;
            if (count < target) {
                counter.innerText = Math.ceil(count);
                requestAnimationFrame(update);
            } else {
                counter.innerText = target + "+";
            }
        };
        update();
    };

    const trusted = document.querySelector(".trusted");
    if (trusted) {
        const statsObserver = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                statCounters.forEach(startCounter);
                statsObserver.disconnect();
            }
        }, { threshold: 0.4 });

        statsObserver.observe(trusted);
    }

    /* =======================
       THEME TOGGLE (ONCE)
    ======================= */
    const toggleBtn = document.getElementById("toggleTheme");

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark");
            toggleBtn.innerText = document.body.classList.contains("dark")
                ? "☀ Light Mode"
                : "🌙 Dark Mode";
        });
    }

    /* =======================
       SCROLL REVEAL
    ======================= */
    const revealItems = document.querySelectorAll(
        ".feature-card, .step-card, .mentor-card"
    );

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.3 });

    revealItems.forEach(item => revealObserver.observe(item));

    /* =======================
       TESTIMONIAL SLIDER
    ======================= */
    const cards = document.querySelectorAll(".testimonial-card");
    const prev = document.querySelector(".prev");
    const next = document.querySelector(".next");

    let index = 0;

    const showTestimonial = (i) => {
        cards.forEach(card => card.classList.remove("active"));
        cards[i].classList.add("active");
    };

    if (next && prev && cards.length) {
        next.addEventListener("click", () => {
            index = (index + 1) % cards.length;
            showTestimonial(index);
        });

        prev.addEventListener("click", () => {
            index = (index - 1 + cards.length) % cards.length;
            showTestimonial(index);
        });

        setInterval(() => {
            index = (index + 1) % cards.length;
            showTestimonial(index);
        }, 5000);
    }

    /* =======================
       FAQ ACCORDION
    ======================= */
    document.querySelectorAll(".faq-item").forEach(item => {
        item.querySelector(".faq-question")
            .addEventListener("click", () => {
                item.classList.toggle("active");
            });
    });

});

/* =======================
   NEWSLETTER SUBSCRIBE
======================= */
function subscribe() {
    const email = document.getElementById("email").value;
    const message = document.getElementById("message");

    if (email === "" || !email.includes("@")) {
        message.innerText = "❌ Please enter a valid email address.";
        message.style.color = "#ffcccc";
    } else {
        message.innerText = "✅ Thank you for subscribing!";
        message.style.color = "#d1fae5";
        document.getElementById("email").value = "";
    }
}
