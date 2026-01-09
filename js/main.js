const nav = document.getElementById('mainNav');
const toggle = document.getElementById('navToggle');

toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
});

document.querySelectorAll('#mainNav a').forEach(a => {
    a.addEventListener('click', () => nav.classList.remove('open'));
});

document.getElementById('year').textContent = new Date().getFullYear();


const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.main-nav a');

function onScroll() {
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.main-nav a[href="#${id}"]`);
        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(l => l.classList.remove('active'));
            if (link) link.classList.add('active');
        }
    });
}
window.addEventListener('scroll', onScroll);
onScroll();
