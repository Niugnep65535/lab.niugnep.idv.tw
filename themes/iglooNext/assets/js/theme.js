var toggleBtn;

function toggleBtnClicked() {
    const current = document.documentElement.getAttribute('data-color');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-color', next);
    localStorage.setItem('blog-theme', next);
    updateBtnText(next);
}

function init() {
    toggleBtn = document.getElementById('theme-toggle');
    toggleBtn.addEventListener('click', toggleBtnClicked);

    const theme = localStorage.getItem('blog-theme');
    if (theme === null) {
        const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-color', isDarkMode ? 'dark' : 'light');
        updateBtnText(isDarkMode ? 'dark' : 'light')
    } else {
        document.documentElement.setAttribute('data-color', theme);
        updateBtnText(theme)
    }
}

function updateBtnText(theme) {
    toggleBtn.textContent = theme !== 'dark' ? '☀️' : '🌙';
}

document.addEventListener("DOMContentLoaded", init);