window.addEventListener('DOMContentLoaded', () => {
    
    const parallaxElements = {
        judul: document.getElementById('judul-undangan'),
        langit: document.getElementById('langit'),
        gunung: document.getElementById('gunung'),
        pohon: document.getElementById('pohon'),
    };

    window.addEventListener('scroll', () => {
        let scrollValue = window.scrollY;
        if (!parallaxElements.judul) return;
        parallaxElements.judul.style.transform = `translateY(${scrollValue * 0.8}px)`;
        parallaxElements.langit.style.transform = `translateY(${scrollValue * 0.5}px)`;
        parallaxElements.gunung.style.transform = `translateY(${scrollValue * 0.3}px)`;
        parallaxElements.pohon.style.transform = `translateY(${scrollValue * 0.15}px)`;
    });

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
});