(function() {
    // 1. Göz Alıcı CSS Efektlerini Enjekte Et
    const style = document.createElement('style');
    style.textContent = `
        /* Başlangıç hali: Hem sağda, hem hafif eğik, hem küçülmüş, hem şeffaf */
        .magic-item {
            opacity: 0 !important;
            transform: translateX(100px) translateY(20px) scale(0.9) rotate(2deg) !important;
            filter: blur(5px);
            transition: 
                opacity 1.2s cubic-bezier(0.22, 1, 0.36, 1),
                transform 1.2s cubic-bezier(0.22, 1, 0.36, 1),
                filter 1.2s ease !important;
            will-change: transform, opacity, filter;
        }

        /* Varış hali: Her şey tertemiz ve yerli yerinde */
        .magic-show {
            opacity: 1 !important;
            transform: translateX(0) translateY(0) scale(1) rotate(0deg) !important;
            filter: blur(0px);
        }
    `;
    document.head.appendChild(style);

    const initMagic = () => {
        
        const selectors = 'h1, h2, h3, p, img, button, .card, li, section > div, footer, nav';
        const elements = document.querySelectorAll(selectors);

        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -100px 0px" 
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    
                    const delay = (index % 5) * 150; 
                    
                    setTimeout(() => {
                        entry.target.classList.add('magic-show');
                    }, delay);

                    observer.unobserve(entry.target); 
                }
            });
        }, observerOptions);

        elements.forEach(el => {
            el.classList.add('magic-item');
            observer.observe(el);
        });
    };

    window.addEventListener('load', initMagic);
})();

