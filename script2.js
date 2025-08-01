
const links = document.querySelectorAll('.nav-links a');
const hoverBar = document.querySelector('.hover-bar');
const navLinks = document.querySelector('.nav-links');

links.forEach(link => {
link.addEventListener('mouseenter', (e) => {
    const linkRect = e.target.getBoundingClientRect();
    const parentRect = navLinks.getBoundingClientRect();
    const offset = linkRect.left - parentRect.left;

    hoverBar.style.width = `${linkRect.width}px`;
    hoverBar.style.transform = `translateX(${offset}px)`;
});
});

// Optional: reset on mouse leave
navLinks.addEventListener('mouseleave', () => {
hoverBar.style.width = `0`;
});

