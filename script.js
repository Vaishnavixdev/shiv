// ===============================
// TYPING ANIMATION
// ===============================

const typingText = [
    "Sports Captain Candidate 🏆",
    "Cultural Secretary Candidate 🎭",
    "School Topper 📚",
    "Future Leader ⭐",
    "Team Player 🤝"
];

let textIndex = 0;
let charIndex = 0;

const typingElement = document.getElementById("typing");

function typeEffect() {

    if (charIndex < typingText[textIndex].length) {

        typingElement.textContent += typingText[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    }

    else {

        setTimeout(eraseEffect, 1500);

    }

}

function eraseEffect() {

    if (charIndex > 0) {

        typingElement.textContent =
            typingText[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

    }

    else {

        textIndex++;

        if (textIndex >= typingText.length) {

            textIndex = 0;

        }

        setTimeout(typeEffect, 300);

    }

}

window.onload = typeEffect;



// ===============================
// DARK MODE
// ===============================

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

    }

    else {

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");

    }

});



// ===============================
// COUNTER
// ===============================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = Number(counter.getAttribute("data-target"));

        const current = Number(counter.innerText);

        const increment = Math.ceil(target / 100);

        if (current < target) {

            counter.innerText = current + increment;

            setTimeout(updateCounter, 25);

        }

        else {

            counter.innerText = target;

        }

    };

    updateCounter();

});



// ===============================
// SCROLL TO TOP
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});



// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.querySelector(".menu-btn");

const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("open");

});



// ===============================
// ACTIVE NAVIGATION
// ===============================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});



// ===============================
// SCROLL ANIMATION
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

const hiddenElements = document.querySelectorAll(

    ".stat-card,.leader-card,.achievement-card,.vision-card,.testimonial-card,.contact-form"

);

hiddenElements.forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});



// ===============================
// CONTACT FORM
// ===============================

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = contactForm.querySelector("input").value;

    alert("Thank you " + name + "! Your message has been received.");

    contactForm.reset();

});



// ===============================
// BUTTON HOVER EFFECT
// ===============================

const buttons = document.querySelectorAll(".btn,.btn2");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

});



// ===============================
// CURRENT YEAR
// ===============================

const copyright = document.querySelector(".copyright");

copyright.innerHTML =
    "© " + new Date().getFullYear() +
    " Shiv Gajanan Manore | All Rights Reserved.";