const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

if (!burger || !navLinks) {
    console.error('Burger atau nav-links tidak ditemukan');
} else {
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}