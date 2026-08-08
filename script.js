function applicaXilofono(selector, ritardoIniziale) {
    const elemento = document.querySelector(selector);
    if (!elemento) return ritardoIniziale;

    const righe = elemento.innerHTML.split(/<br\s*\/?>/i);
    elemento.innerHTML = '';
    let contatore = ritardoIniziale;

    righe.forEach((riga, index) => {
        [...riga].forEach(char => {
            const span = document.createElement('span');
            span.className = 'lettera';
            span.style.animationDelay = `${contatore * 0.02}s`;
            span.innerHTML = char === ' ' ? '&nbsp;' : char;
            elemento.appendChild(span);
            contatore++;
        });

        if (index < righe.length - 1) {
            elemento.appendChild(document.createElement('br'));
        }
    });

    return contatore;
}

document.addEventListener("DOMContentLoaded", () => {
    const fineTitolo = applicaXilofono('.titolo', 0);
    applicaXilofono('.sotto-titolo', fineTitolo + 10);
});


/* --- LOGICA CAROSELLO COMPETENZE --- */
document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('sliderTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (!track || !prevBtn || !nextBtn) return;

    let cards = Array.from(track.querySelectorAll('.slide-card'));
    if (cards.length === 0) return;

    // Rimuove eventuali cloni preesistenti
    track.querySelectorAll('.is-clone').forEach(el => el.remove());
    cards = Array.from(track.querySelectorAll('.slide-card'));

    // Clona la prima e l'ultima scheda per il loop infinito
    const firstClone = cards[0].cloneNode(true);
    const lastClone = cards[cards.length - 1].cloneNode(true);

    firstClone.classList.add('is-clone');
    lastClone.classList.add('is-clone');

    track.appendChild(firstClone);
    track.insertBefore(lastClone, cards[0]);

    cards = Array.from(track.querySelectorAll('.slide-card'));

    let currentIndex = 1;
    let isTransitioning = false;

    function updateSlider(animate = true) {
        if (animate) {
            track.style.transition = 'transform 0.5s ease-in-out';
        } else {
            track.style.transition = 'none';
        }
        track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;
    }

    updateSlider(false);

    nextBtn.addEventListener('click', () => {
        if (isTransitioning) return;
        isTransitioning = true;
        currentIndex++;
        updateSlider(true);
    });

    prevBtn.addEventListener('click', () => {
        if (isTransitioning) return;
        isTransitioning = true;
        currentIndex--;
        updateSlider(true);
    });

    track.addEventListener('transitionend', (e) => {
        if (e.target !== track || e.propertyName !== 'transform') return;

        isTransitioning = false;
        
        if (cards[currentIndex].classList.contains('is-clone')) {
            track.style.transition = 'none';

            if (currentIndex === 0) {
                currentIndex = cards.length - 2;
            } else if (currentIndex === cards.length - 1) {
                currentIndex = 1;
            }

            track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;
            void track.offsetWidth;
        }
    });
});

/*--- faq --- */

document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        const answer = faqItem.querySelector('.faq-answer');

        // Chiude le altre schede aperte
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem && item.classList.contains('active')) {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            }
        });

        // Attiva o disattiva la scheda corrente
        faqItem.classList.toggle('active');

        if (faqItem.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + 50 + "px";
        } else {
            answer.style.maxHeight = null;
        }
    });
});

/*--- privacy --- */
document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('openPrivacyModal');
    const closeBtn = document.getElementById('closePrivacyModal');
    const modal = document.getElementById('privacyModal');

    if (openBtn && closeBtn && modal) {
        openBtn.addEventListener('click', () => {
            modal.classList.add('active');
        });

        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
});