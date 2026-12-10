var theme = localStorage.getItem('theme');
var color = localStorage.getItem('color');
var themeSelecter = null;

function syncTheme() {
    document.documentElement.dataset.theme = theme ?? "beta";
    document.documentElement.dataset.color = color ?? "light";
}
function syncRecord() {
    localStorage.setItem('theme', theme ?? 'beta');
    localStorage.setItem('color', color ?? 'light');
}

function onLoad() {
    // part 1: load themes
    if (theme === null || color === null) {
        const cookies = loadLegacyCookies();
        if (theme === null) {
            localStorage.setItem('theme', cookies[0] ?? 'beta');
            theme = cookies[0] ?? 'beta';
        }            
        if (color === null) {
            localStorage.setItem('color', cookies[1] ?? 'light');
            color = cookies[1] ?? 'beta';
        }            
    }
    syncTheme();
    themeSelecter = document.getElementById('theme-select');

    // 載入後要同步主題下拉選單
    // .Where(x => x.dataset.theme == theme && x.dataset.color == color);（迫真）
    const selectedOption = themeSelecter
        .querySelector
        (`[data-theme=${theme}][data-color=${color}]`);  
    if (selectedOption !== null) selectedOption.selected = true;

    themeSelecter.addEventListener('change', onThemeChanged);
}

function loadLegacyCookies() {
    const theme = document.cookie
        .split(';')
        .find((row) => row.trim().startsWith('page-theme='))
        ?.split('=')[1];
    const color = document.cookie
        .split(';')
        .find((row) => row.trim().startsWith('page-color='))
        ?.split('=')[1];
    return [theme, color];
}

// 主題切換邏輯
// 話說我為什麼要在 JS 寫 C# 的 event 命名方式www
function onThemeChanged() {
    const option = themeSelecter.selectedOptions[0];
    theme = option.dataset.theme.trim();
    color = option.dataset.color.trim();
    console.log(`${theme} ${color}`);
    syncTheme();
    syncRecord();
}

document.addEventListener('DOMContentLoaded', onLoad);
