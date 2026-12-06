document.documentElement.classList.add('js');

const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');

if (menuToggle instanceof HTMLButtonElement && mobileMenu instanceof HTMLElement) {
    const openIcon = menuToggle.querySelector('[data-menu-icon-open]');
    const closeIcon = menuToggle.querySelector('[data-menu-icon-close]');
    const menuLinks = [...mobileMenu.querySelectorAll('a')];

    const setMenuState = (isOpen, shouldMoveFocus = false) => {
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        mobileMenu.hidden = !isOpen;
        openIcon?.classList.toggle('hidden', isOpen);
        closeIcon?.classList.toggle('hidden', !isOpen);

        if (isOpen && shouldMoveFocus) {
            menuLinks[0]?.focus();
        }
    };

    setMenuState(false);

    menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

        setMenuState(!isOpen, !isOpen);
    });

    menuLinks.forEach((link) => {
        link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || menuToggle.getAttribute('aria-expanded') !== 'true') {
            return;
        }

        setMenuState(false);
        menuToggle.focus();
    });
}
