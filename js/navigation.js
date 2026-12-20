(() => {
    const header = document.querySelector('header');
    const toggle = header?.querySelector('.menu-toggle');
    const nav = header?.querySelector('nav');
    if (!header || !toggle || !nav) return;

    const compact = window.matchMedia('(max-width: 850px)');
    const setMenu = (open, restoreFocus = false) => {
        header.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
        if (restoreFocus) toggle.focus();
    };

    toggle.addEventListener('click', () => {
        setMenu(!header.classList.contains('menu-open'));
    });
    nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && header.classList.contains('menu-open')) {
            setMenu(false, true);
        }
    });
    document.addEventListener('click', (event) => {
        if (!header.contains(event.target)) setMenu(false);
    });
    compact.addEventListener('change', () => setMenu(false));

    const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
    document.documentElement.classList.add('js-ready');
})();
