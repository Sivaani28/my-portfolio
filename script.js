/* SCROLL REVEAL */

const revealElements = document.querySelectorAll("section");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((section) => {
    section.classList.add("reveal");
    revealObserver.observe(section);
});
/* TYPING ANIMATION */

const typingText = document.querySelector(".typing-text");

const words = [
    "Technology Enthusiast",
    "Aspiring Developer",
    "Cybersecurity Learner",
    "Creative Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
/* NEON PARTICLE CURSOR TRAIL */

let lastParticleTime = 0;

document.addEventListener("mousemove", (event) => {

    const currentTime = Date.now();

    if (currentTime - lastParticleTime < 18) {
        return;
    }

    lastParticleTime = currentTime;

    const particle = document.createElement("div");

    particle.classList.add("cursor-particle");

    particle.style.left = event.clientX + "px";
    particle.style.top = event.clientY + "px";

    // Random neon colours
    const hue = Math.floor(Math.random() * 100) + 250;

    particle.style.setProperty("--hue", hue);

    // Random particle sizes
    const size = Math.random() * 7 + 4;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 700);

});