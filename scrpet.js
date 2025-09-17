document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS animations
    AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-in-out',
    });

    // Countdown timer
    const countdown = () => {
        const countDownDate = new Date();
        countDownDate.setDate(countDownDate.getDate() + 5);
        countDownDate.setHours(14, 20, 30, 0);

        const interval = setInterval(function() {
            const now = new Date().getTime();
            const distance = countDownDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            const boxes = document.querySelectorAll('.countdown-box .time-value');
            if (boxes.length === 4) {
                boxes[0].textContent = days.toString().padStart(2, '0');
                boxes[1].textContent = hours.toString().padStart(2, '0');
                boxes[2].textContent = minutes.toString().padStart(2, '0');
                boxes[3].textContent = seconds.toString().padStart(2, '0');
            }

            if (distance < 0) {
                clearInterval(interval);
                boxes.forEach(box => box.textContent = "00");
            }
        }, 1000);
    };
    countdown();

    // Mobile menu functionality
    const menuToggle = document.getElementById('menu-toggle');
    const closeMenu = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('overlay');

    function closeMobileMenu() {
        if (mobileMenu && overlay) {
            mobileMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    if (menuToggle && mobileMenu && overlay) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeMenu) closeMenu.addEventListener('click', closeMobileMenu);
    if (overlay) overlay.addEventListener('click', closeMobileMenu);

    // Close menu when clicking on links
    const menuLinks = document.querySelectorAll('#mobile-menu a');
    menuLinks.forEach(link => link.addEventListener('click', closeMobileMenu));
});