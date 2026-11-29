// ======================== Theme ========================

// The theme is the one of the system, until the user chooses one with the button.
// This runs in the head, before anything is drawn, so the page never flashes in the other theme.
const THEME_KEY = 'theme';
const THEMES = ['dark', 'light'];
const systemLight = matchMedia('(prefers-color-scheme: light)');

// The storage may be blocked by the browser
function getSavedTheme(){
    try {
        const theme = localStorage.getItem(THEME_KEY);
        if (THEMES.includes(theme)) return theme;
        // Before the themes followed the system, only the light one was ever chosen by the user
        if (localStorage.getItem('whitemode') === 'true') return 'light';
    } catch {}
    return null;
}

function saveTheme(theme){
    try {
        localStorage.setItem(THEME_KEY, theme);
        localStorage.removeItem('whitemode');
    } catch {}
}

function applyTheme(theme){
    const root = document.documentElement;
    root.dataset.theme = theme ?? (systemLight.matches ? 'light' : 'dark');
    const color = root.dataset.theme === 'light' ? '#f7f7f7' : '#070b1d'; // --base-color, the stylesheet isn't loaded yet
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
}

let chosenTheme = getSavedTheme();
applyTheme(chosenTheme);

systemLight.addEventListener('change', () => applyTheme(chosenTheme));

// The other open tabs of the site
addEventListener('storage', (e) => {
    if (e.key !== THEME_KEY && e.key !== null) return;
    chosenTheme = getSavedTheme();
    applyTheme(chosenTheme);
});

function initThemeSwitch(){
    document.getElementById('theme-switch').addEventListener('click', () => {
        chosenTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
        saveTheme(chosenTheme);
        applyTheme(chosenTheme);
    });
}

// ======================== Language Menu ========================

// A site with one language doesn't have the menu
function initLanguageMenu(){
    const menu = document.querySelector('#lang-switch details');
    if (!menu) return;

    document.addEventListener('click', (e) => {
        if (!menu.contains(e.target)) menu.open = false;
    });
    menu.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !menu.open) return;
        menu.open = false;
        menu.querySelector('summary').focus();
    });
    menu.addEventListener('focusout', (e) => {
        if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initThemeSwitch();
    initLanguageMenu();
});

// ======================== Popups buttons ========================

function openPopup(popupId) {
    document.getElementById(popupId).style.display = "flex";
}

function closePopup(event, popupId) {
    if (!event || event.target === document.getElementById(popupId)) {
        document.getElementById(popupId).style.display = "none";
    }
}