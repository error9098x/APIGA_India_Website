// APIGA India 2027 countdown to the start of the workshop. Hidden once the event begins.
// Change the date below if the event start moves.
(function () {
    const EVENT_START = Date.parse('2027-02-01T09:00:00+05:30'); // 1 Feb 2027, 9:00 AM IST

    const timers = document.querySelectorAll('[data-countdown]');
    if (!timers.length) return;
    const pad = (n) => String(n).padStart(2, '0');

    function render() {
        const left = Math.floor((EVENT_START - Date.now()) / 1000);
        if (left <= 0) {
            timers.forEach((timer) => { timer.hidden = true; });
            return false;
        }
        const values = {
            days: Math.floor(left / 86400),
            hours: pad(Math.floor((left % 86400) / 3600)),
            minutes: pad(Math.floor((left % 3600) / 60)),
            seconds: pad(left % 60),
        };
        timers.forEach((timer) => {
            Object.keys(values).forEach((unit) => {
                const el = timer.querySelector(`[data-unit="${unit}"]`);
                if (el) el.textContent = values[unit];
            });
        });
        return true;
    }

    if (render()) {
        const interval = setInterval(() => {
            if (!render()) clearInterval(interval);
        }, 1000);
    }
})();
