// APIGA India 2027 applications: countdown, Apply-button confetti and the closed state.
// Change the two dates below if the deadline or the event start moves.
(function () {
    const APPLY_BY = Date.parse('2026-12-10T23:59:59+05:30');   // 10 Dec 2026, 11:59 PM IST
    const EVENT_START = Date.parse('2027-02-01T09:00:00+05:30'); // 1 Feb 2027, 9:00 AM IST
    const URGENT_MS = 3 * 24 * 60 * 60 * 1000;

    const root = document.documentElement;
    const timers = document.querySelectorAll('[data-countdown]');
    const pad = (n) => String(n).padStart(2, '0');

    function phase(now) {
        if (now < APPLY_BY) return { target: APPLY_BY, label: 'Applications close in' };
        if (now < EVENT_START) return { target: EVENT_START, label: 'APIGA India 2027 begins in' };
        return null;
    }

    function render() {
        const now = Date.now();
        root.classList.toggle('applications-closed', now >= APPLY_BY);

        const current = phase(now);
        timers.forEach((timer) => {
            if (!current) {
                timer.hidden = true;
                return;
            }
            const left = Math.max(0, Math.floor((current.target - now) / 1000));
            const values = {
                days: Math.floor(left / 86400),
                hours: pad(Math.floor((left % 86400) / 3600)),
                minutes: pad(Math.floor((left % 3600) / 60)),
                seconds: pad(left % 60),
            };
            timer.querySelector('[data-countdown-label]').textContent = current.label;
            Object.keys(values).forEach((unit) => {
                const el = timer.querySelector(`[data-unit="${unit}"]`);
                if (el) el.textContent = values[unit];
            });
            timer.classList.toggle('is-urgent', current.target === APPLY_BY && current.target - now <= URGENT_MS);
        });
        return Boolean(current);
    }

    if (render() && timers.length) {
        const interval = setInterval(() => {
            if (!render()) clearInterval(interval);
        }, 1000);
    }

    // Confetti on Apply clicks. The library loads on first use, so pages stay light.
    let confettiReady = null;
    function loadConfetti() {
        if (!confettiReady) {
            confettiReady = new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js';
                script.onload = () => resolve(window.confetti);
                script.onerror = reject;
                document.head.appendChild(script);
            });
        }
        return confettiReady;
    }

    // Start loading on hover/focus so the burst is instant on click.
    const warmUp = (event) => {
        if (event.target.closest && event.target.closest('[data-apply]')) loadConfetti().catch(() => {});
    };
    document.addEventListener('pointerover', warmUp, { passive: true });
    document.addEventListener('focusin', warmUp);

    document.addEventListener('click', (event) => {
        if (!event.target.closest('[data-apply]')) return;
        loadConfetti()
            .then((confetti) => confetti({
                particleCount: 140,
                spread: 75,
                origin: { y: 0.65 },
                colors: ['#FF9933', '#FFFFFF', '#138808', '#2463EB'],
                disableForReducedMotion: true,
            }))
            .catch(() => {});
    });
})();
