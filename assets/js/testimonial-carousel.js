/* Carrossel adaptado da página de imersão da Michele Azeredo. */
(() => {
    'use strict';
    document.querySelectorAll('[data-testimonial-carousel]').forEach(carousel => {
        const viewport = carousel.querySelector('.testimonial-viewport');
        const slides = [...carousel.querySelectorAll('.testimonial-slide')];
        const track = carousel.querySelector('.testimonial-track');
        const dialog = carousel.querySelector('.testimonial-dialog');
        const fullImage = dialog.querySelector('img');
        let returnFocus;
        function openImage(link, source) {
            fullImage.src = link.href;
            fullImage.alt = link.querySelector('img').alt;
            returnFocus = source;
            dialog.showModal();
        }
        track.addEventListener('click', event => {
            const link = event.target.closest('.testimonial-open');
            if (!link || typeof dialog.showModal !== 'function') return;
            const slide = link.closest('.testimonial-slide');
            const source = slides[Number(slide.dataset.slideIndex)]?.querySelector('.testimonial-open');
            if (!source) return;
            event.preventDefault();
            openImage(link, source);
        });
        dialog.addEventListener('close', () => returnFocus?.focus({ preventScroll: true }));
        dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
        if (!slides.length) return;
        carousel.querySelector('.testimonials-placeholder').hidden = true;
        viewport.hidden = false;
        slides.forEach((slide, index) => {
            slide.dataset.slideIndex = index;
            slide.setAttribute('role', 'group');
            slide.setAttribute('aria-roledescription', 'slide');
            slide.setAttribute('aria-label', `Depoimento ${index + 1} de ${slides.length}`);
        });
        carousel.dataset.slideCount = slides.length;
        if (slides.length === 1) return;
        viewport.tabIndex = 0;
        // As cópias permitem atravessar as extremidades sem interromper a rolagem.
        const copy = slide => {
            const clone = slide.cloneNode(true);
            clone.dataset.loopClone = '';
            clone.setAttribute('aria-hidden', 'true');
            clone.querySelectorAll('a, button, [tabindex]').forEach(element => element.tabIndex = -1);
            clone.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
            return clone;
        };
        track.prepend(...slides.map(copy));
        track.append(...slides.map(copy));
        let initialized = false;
        let previousStep = 0;
        const dots = carousel.querySelector('.testimonial-dots');
        const status = carousel.querySelector('.testimonial-status');
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const pause = carousel.querySelector('.testimonial-pause');
        let paused = false;
        let visible = !('IntersectionObserver' in window);
        let hovered = false;
        let dragging = false;
        let autoFrame;
        let lastTime = 0;
        let autoPosition = null;
        let manualUntil = 0;
        const speedPixelsPerSecond = 96;
        viewport.classList.add('testimonial-continuous');
        let scrollTimer;
        let frame;
        let anchors = [];
        let buttons = [];
        let page = 0;

        function stop() {
            cancelAnimationFrame(autoFrame);
            autoFrame = null;
            lastTime = 0;
            autoPosition = null;
        }
        function canAutoplay() {
            return !paused && !reducedMotion.matches && visible && !hovered && !dragging && !document.hidden && !dialog?.open && !carousel.contains(document.activeElement) && slides.length > 1;
        }
        function tick(time) {
            autoFrame = null;
            if (!canAutoplay()) { stop(); return; }
            const elapsed = lastTime ? Math.min(time - lastTime, 64) : 0;
            lastTime = time;
            if (time >= manualUntil) {
                if (autoPosition === null || Math.abs(viewport.scrollLeft - autoPosition) > 2) autoPosition = viewport.scrollLeft;
                const cycle = slides.length * step();
                autoPosition += elapsed * speedPixelsPerSecond / 1000;
                if (autoPosition >= cycle * 2) autoPosition -= cycle;
                else if (autoPosition < cycle) autoPosition += cycle;
                viewport.scrollTo({left: autoPosition, behavior: 'instant'});
            } else autoPosition = null;
            autoFrame = requestAnimationFrame(tick);
        }
        function schedule() {
            if (!canAutoplay()) { stop(); return; }
            if (!autoFrame) autoFrame = requestAnimationFrame(tick);
        }
        function step() {
            return slides[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(carousel.querySelector('.testimonial-track')).gap) || 0);
        }
        function update() {
            frame = null;
            const physical = viewport.scrollLeft / step() - slides.length;
            const current = ((physical % slides.length) + slides.length) % slides.length;
            page = Math.round(current) % slides.length;
            buttons.forEach((button, i) => {
                if (i === page) button.setAttribute('aria-current', 'true');
                else button.removeAttribute('aria-current');
            });
            status.textContent = `Depoimento ${page + 1} de ${slides.length}`;
        }
        function go(next) {
            stop();
            manualUntil = performance.now() + 1100;
            // Usa a cópia mais próxima para evitar atravessar todo o carrossel.
            const logical = ((next % slides.length) + slides.length) % slides.length;
            const physical = viewport.scrollLeft / step();
            const nearest = logical + Math.round((physical - logical) / slides.length) * slides.length;
            const target = Math.max(logical, Math.min(logical + slides.length * 2, nearest));
            page = logical;
            clearTimeout(scrollTimer);
            viewport.scrollTo({left: target * step(), behavior: reducedMotion.matches ? 'instant' : 'smooth'});
            schedule();
        }
        function normalize() {
            if (dragging) return;
            const cycle = slides.length * step();
            const left = viewport.scrollLeft;
            if (left < cycle - 1 || left >= cycle * 2 - 1) {
                viewport.scrollTo({left: cycle + ((left - cycle) % cycle + cycle) % cycle, behavior: 'instant'});
            }
            update(); schedule();
        }
        function resize() {
            const next = slides.map((_, index) => index);
            if (next.join(',') !== anchors.join(',')) {
                anchors = next;
                dots.replaceChildren();
                buttons = anchors.map((value, i) => {
                    const button = document.createElement('button');
                    button.type = 'button';
                    button.setAttribute('aria-label', `Mostrar depoimento ${i + 1} de ${slides.length}`);
                    button.addEventListener('click', () => go(i));
                    dots.append(button);
                    return button;
                });
            }
            const newStep = step();
            if (!initialized || Math.abs(newStep - previousStep) > 0.5) {
                viewport.scrollTo({left: (slides.length + anchors[Math.min(page, anchors.length - 1)]) * newStep, behavior: 'instant'});
                initialized = true;
            }
            previousStep = newStep;
            update(); schedule();
        }
        carousel.querySelector('.testimonial-prev').addEventListener('click', () => go(page - 1));
        carousel.querySelector('.testimonial-next').addEventListener('click', () => go(page + 1));
        viewport.addEventListener('keydown', event => {
            if (event.target !== viewport || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
            event.preventDefault();
            go(event.key === 'Home' ? 0 : event.key === 'End' ? anchors.length - 1 : page + (event.key === 'ArrowRight' ? 1 : -1));
        });
        pause.addEventListener('click', () => {
            paused = !paused;
            pause.setAttribute('aria-pressed', String(paused));
            schedule();
        });
        viewport.addEventListener('scrollend', normalize);
        viewport.addEventListener('scroll', () => {
            if (!frame) frame = requestAnimationFrame(update);
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(normalize, 180);
        }, {passive:true});
        carousel.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hovered = true; stop(); } });
        carousel.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') { hovered = false; schedule(); } });
        viewport.addEventListener('pointerdown', () => { dragging = true; stop(); });
        viewport.addEventListener('wheel', () => { manualUntil = performance.now() + 1200; autoPosition = null; }, {passive:true});
        window.addEventListener('pointerup', () => { if (!dragging) return; manualUntil = performance.now() + 1200; dragging = false; clearTimeout(scrollTimer); scrollTimer = setTimeout(normalize, 250); schedule(); });
        window.addEventListener('pointercancel', () => { dragging = false; schedule(); });
        carousel.addEventListener('focusin', stop);
        carousel.addEventListener('focusout', () => queueMicrotask(schedule));
        document.addEventListener('visibilitychange', schedule);
        reducedMotion.addEventListener('change', schedule);
        dialog.addEventListener('close', schedule);
        if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }, {threshold:0.2}).observe(carousel);
        if ('ResizeObserver' in window) new ResizeObserver(resize).observe(viewport);
        else window.addEventListener('resize', resize);
        carousel.querySelector('.testimonial-toolbar').hidden = false;
        dots.hidden = false;
        resize();
    });
})();
