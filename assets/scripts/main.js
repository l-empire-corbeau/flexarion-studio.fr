(function () {
    const toggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('header nav ul');
    if (!toggle || !navList) return;

    toggle.addEventListener('click', function () {
        const isOpen = this.classList.toggle('active');
        navList.classList.toggle('nav-open', isOpen);
        this.setAttribute('aria-expanded', String(isOpen));
    });
})();
