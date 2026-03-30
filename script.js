const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

function updateIcon() {
    if (body.classList.contains('light-mode')) {
        themeToggle.innerHTML = '☀️'; // Sol para light mode
    } else {
        themeToggle.innerHTML = '🌙'; // Lua para dark mode
    }
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    updateIcon();
    // Salvar preferência no localStorage
    if (body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light');
    } else {
        localStorage.setItem('theme', 'dark');
    }
});

// Carregar tema salvo
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
}
updateIcon();

// Armazenar perfil ativo no localStorage
const profileLinks = document.querySelectorAll('.profile a');
profileLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const img = link.querySelector('img');
        const name = link.querySelector('p').textContent;
        localStorage.setItem('perfilAtivoNome', name);
        localStorage.setItem('perfilAtivoImagem', img.src);
    });
});