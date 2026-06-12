(function () {
    'use strict';

    // =============================================
    // Boot Sequence — Auto-hide
    // =============================================
    const bootOverlay = document.getElementById('boot-overlay');
    if (bootOverlay) {
        setTimeout(function () {
            bootOverlay.classList.add('hidden');
        }, 2600);
    }

    // =============================================
    // Uptime Counter
    // =============================================
    const uptimeEl = document.getElementById('uptime');
    if (uptimeEl) {
        var startTime = Date.now();
        function updateUptime() {
            var elapsed = Math.floor((Date.now() - startTime) / 1000);
            var d = Math.floor(elapsed / 86400);
            var h = Math.floor((elapsed % 86400) / 3600);
            var m = Math.floor((elapsed % 3600) / 60);
            uptimeEl.textContent = d + 'd ' + h + 'h ' + m + 'm';
        }
        updateUptime();
        setInterval(updateUptime, 30000);
    }

    // =============================================
    // ASCII Art — Typing Effect
    // =============================================
    const asciiEl = document.getElementById('ascii-text');
    if (asciiEl) {
        const art = [
            '  ____     ______   _        _____   _____    ______ ',
            ' |  ___|  |  ____| | |      |_   _| |  __ \\  |  ____|',
            ' | |__    | |__    | |        | |   | |__  | | |__   ',
            ' |  __|   |  __|   | |        | |   |  ___/  |  __|  ',
            ' | |      | |____  | |____   _| |_  | |      | |____ ',
            ' |_|      |______| |______| |_____| |_|      |______|'
        ].join('\n');
        let index = 0;
        asciiEl.textContent = '';
        function typeChar() {
            if (index < art.length) {
                asciiEl.textContent += art[index];
                index++;
                setTimeout(typeChar, 12);
            }
        }
        setTimeout(typeChar, 400);
    }

    // =============================================
    // Theme / Dark Mode
    // =============================================
    const themeToggle = document.getElementById('themeToggle');
    const toggleIcon = themeToggle ? themeToggle.querySelector('.toggle-icon') : null;

    function getTheme() {
        return localStorage.getItem('theme') || 'light';
    }

    function setTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (toggleIcon) toggleIcon.textContent = '☀️';
        } else {
            document.documentElement.removeAttribute('data-theme');
            if (toggleIcon) toggleIcon.textContent = '🌙';
        }
        localStorage.setItem('theme', theme);
    }

    setTheme(getTheme());

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const current = getTheme();
            setTheme(current === 'dark' ? 'light' : 'dark');
        });
    }

    // =============================================
    // Mobile Nav Toggle
    // =============================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('open');
            navToggle.textContent = navMenu.classList.contains('open') ? '✕' : '☰';
        });

        navMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navMenu.classList.remove('open');
                navToggle.textContent = '☰';
            });
        });
    }

    // =============================================
    // Scroll Reveal
    // =============================================
    const revealElements = document.querySelectorAll('.reveal');

    if (revealElements.length > 0 && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(function (el) {
            revealObserver.observe(el);
        });
    } else {
        revealElements.forEach(function (el) {
            el.classList.add('visible');
        });
    }

    // =============================================
    // Skill Bars — Animate on visible
    // =============================================
    const skillBars = document.querySelectorAll('.skill-bar');

    if (skillBars.length > 0 && 'IntersectionObserver' in window) {
        const barObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const targetWidth = bar.getAttribute('data-width');
                    if (targetWidth) {
                        bar.style.setProperty('--target-width', targetWidth + '%');
                        bar.classList.add('animate');
                        bar.style.width = targetWidth + '%';
                    }
                    barObserver.unobserve(bar);
                }
            });
        }, { threshold: 0.5 });

        skillBars.forEach(function (bar) {
            barObserver.observe(bar);
        });
    } else {
        skillBars.forEach(function (bar) {
            var targetWidth = bar.getAttribute('data-width');
            if (targetWidth) {
                bar.style.width = targetWidth + '%';
            }
        });
    }

    // =============================================
    // Count Up — Stats
    // =============================================
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateCountUp(el) {
        const target = parseInt(el.getAttribute('data-target'), 10);
        if (isNaN(target)) return;
        let current = 0;
        const increment = Math.max(1, Math.ceil(target / 40));
        const duration = 1500;
        const stepTime = Math.max(16, duration / Math.ceil(target / increment));

        function update() {
            current += increment;
            if (current >= target) {
                el.textContent = target;
                return;
            }
            el.textContent = current;
            setTimeout(update, stepTime);
        }
        update();
    }

    if (statNumbers.length > 0 && 'IntersectionObserver' in window) {
        const countObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCountUp(entry.target);
                    countObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(function (el) {
            countObserver.observe(el);
        });
    } else {
        statNumbers.forEach(function (el) {
            el.textContent = el.getAttribute('data-target');
        });
    }

    // =============================================
    // Back to Top Button
    // =============================================
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // =============================================
    // Contact Form Validation
    // =============================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        const formGroups = contactForm.querySelectorAll('.form-group');

        function validateField(group) {
            const input = group.querySelector('input, textarea');
            const error = group.querySelector('.form-error');
            if (!input || !error) return true;

            if (input.hasAttribute('required') && !input.value.trim()) {
                input.classList.add('error');
                error.classList.add('visible');
                return false;
            }

            if (input.type === 'email' && input.value.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value.trim())) {
                    input.classList.add('error');
                    error.classList.add('visible');
                    error.textContent = 'Por favor ingresa un email válido';
                    return false;
                }
            }

            input.classList.remove('error');
            error.classList.remove('visible');
            return true;
        }

        formGroups.forEach(function (group) {
            const input = group.querySelector('input, textarea');
            if (input) {
                input.addEventListener('blur', function () { validateField(group); });
                input.addEventListener('input', function () {
                    if (input.classList.contains('error')) {
                        validateField(group);
                    }
                });
            }
        });

        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            let valid = true;

            formGroups.forEach(function (group) {
                if (!validateField(group)) {
                    valid = false;
                }
            });

            if (valid) {
                const formEl = contactForm;
                formEl.style.display = 'none';
                const successMsg = document.createElement('div');
                successMsg.className = 'form-success visible';
                successMsg.innerHTML = '<div class="success-icon">✅</div><h3>¡Mensaje enviado!</h3><p>Gracias por contactarme, te responderé pronto.</p>';
                formEl.parentNode.appendChild(successMsg);
            }
        });
    }

    // =============================================
    // Canvas — Particles + Matrix Rain
    // =============================================
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let drops = [];
        let animId = null;
        let mouseX = 0;
        let mouseY = 0;
        const matrixChars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = document.documentElement.scrollHeight;
        }

        window.addEventListener('resize', function () {
            resizeCanvas();
            initDrops();
        });

        window.addEventListener('scroll', function () {
            canvas.height = document.documentElement.scrollHeight;
        });

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY + window.scrollY;
        });

        function getThemeColors() {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            return {
                primary: isDark ? '108,99,255' : '108,99,255',
                accent: isDark ? '0,210,211' : '0,210,211',
                secondary: isDark ? '255,107,107' : '255,107,107'
            };
        }

        function createParticle() {
            const colors = getThemeColors();
            const colorOptions = [colors.primary, colors.accent, colors.secondary];
            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.3 - 0.1,
                size: Math.random() * 4 + 1,
                opacity: Math.random() * 0.3 + 0.05,
                color: colorOptions[Math.floor(Math.random() * colorOptions.length)]
            };
        }

        function initParticles() {
            const count = Math.min(40, Math.max(15, Math.floor(window.innerWidth / 30)));
            particles = [];
            for (var i = 0; i < count; i++) {
                particles.push(createParticle());
            }
        }

        function initDrops() {
            const cols = Math.floor(canvas.width / 24);
            drops = [];
            for (var i = 0; i < cols; i++) {
                drops.push({
                    x: i * 24,
                    y: Math.random() * canvas.height,
                    speed: Math.random() * 2 + 1,
                    chars: []
                });
            }
        }

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw matrix drops
            var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            var matrixAlpha = isDark ? 0.12 : 0.06;
            ctx.font = '14px "JetBrains Mono", monospace';
            drops.forEach(function (drop) {
                var char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
                ctx.fillStyle = 'rgba(0, 210, 211, ' + matrixAlpha + ')';
                ctx.fillText(char, drop.x, drop.y);
                drop.y += drop.speed;
                if (drop.y > canvas.height) {
                    drop.y = -20;
                    drop.speed = Math.random() * 2 + 1;
                }
            });

            // Draw particles
            particles.forEach(function (p, i) {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                // Mouse interaction
                var dx = mouseX - p.x;
                var dy = mouseY - p.y;
                var dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    p.vx -= dx * 0.00005;
                    p.vy -= dy * 0.00005;
                }

                // Speed limit
                var speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
                if (speed > 1.5) {
                    p.vx = (p.vx / speed) * 1.5;
                    p.vy = (p.vy / speed) * 1.5;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(' + p.color + ',' + p.opacity + ')';
                ctx.fill();

                // Draw connections
                for (var j = i + 1; j < particles.length; j++) {
                    var q = particles[j];
                    var dx2 = p.x - q.x;
                    var dy2 = p.y - q.y;
                    var dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
                    if (dist2 < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = 'rgba(' + p.color + ',' + (0.06 * (1 - dist2 / 120)) + ')';
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            });

            animId = requestAnimationFrame(drawParticles);
        }

        initParticles();
        initDrops();
        resizeCanvas();
        drawParticles();

        // Reinitialize on theme change
        if (themeToggle) {
            themeToggle.addEventListener('click', function () {
                setTimeout(function () {
                    particles.forEach(function (p) {
                        var colors = getThemeColors();
                        var colorOptions = [colors.primary, colors.accent, colors.secondary];
                        p.color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
                    });
                }, 100);
            });
        }
    }

    // =============================================
    // Scroll-based Progress Bar
    // =============================================
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function () {
        var scrollTop = window.scrollY;
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = progress + '%';
    });

})();
