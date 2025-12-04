document.addEventListener('DOMContentLoaded', () => {
    hljs.highlightAll();

    const themeSwitcher = document.getElementById('theme-switcher');
    const doc = document.documentElement;
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const navbar = document.getElementById("navbar");

    themeSwitcher.addEventListener('click', () => {
        const currentTheme = doc.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            doc.removeAttribute('data-theme');
            themeSwitcher.textContent = '🌙 Modo Escuro';
        } else {
            doc.setAttribute('data-theme', 'dark');
            themeSwitcher.textContent = '☀️ Modo Claro';
        }
    });

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 60) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    window.openNav = () => {
        console.log("hello from openNav");
        navbar.style.display = 'block';
    }

    window.closeNav = () => {
        console.log("hello from closeNav");
        navbar.style.display = 'none';
    }
});
