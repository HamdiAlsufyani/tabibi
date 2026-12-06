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

const siteHeader = document.querySelector('[data-site-header]');

if (siteHeader instanceof HTMLElement) {
    const minimumScrollDelta = 8;
    const revealDelayAfterScrollStops = 250;
    let lastScrollPosition = window.scrollY;
    let isUpdateQueued = false;
    let revealTimer;

    const setHeaderHidden = (isHidden) => {
        siteHeader.toggleAttribute('data-hidden', isHidden);
    };

    const mustStayVisible = () => menuToggle?.getAttribute('aria-expanded') === 'true' || siteHeader.querySelector(':focus-visible') !== null;

    const updateHeaderVisibility = () => {
        isUpdateQueued = false;

        const scrollPosition = Math.max(window.scrollY, 0);
        const scrollDelta = scrollPosition - lastScrollPosition;

        if (scrollPosition <= siteHeader.offsetHeight || mustStayVisible()) {
            setHeaderHidden(false);
            lastScrollPosition = scrollPosition;

            return;
        }

        if (Math.abs(scrollDelta) < minimumScrollDelta) {
            return;
        }

        setHeaderHidden(scrollDelta > 0);
        lastScrollPosition = scrollPosition;
    };

    window.addEventListener('scroll', () => {
        if (!isUpdateQueued) {
            isUpdateQueued = true;
            window.requestAnimationFrame(updateHeaderVisibility);
        }

        window.clearTimeout(revealTimer);
        revealTimer = window.setTimeout(() => setHeaderHidden(false), revealDelayAfterScrollStops);
    }, { passive: true });

    siteHeader.addEventListener('focusin', () => setHeaderHidden(false));
    menuToggle?.addEventListener('click', () => setHeaderHidden(false));
}
