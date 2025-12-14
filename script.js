function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}


const toggle = document.getElementById('darkModeToggle');


toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});
