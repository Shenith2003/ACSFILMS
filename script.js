document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.link-item');

    /**
     * Implementation of staggered entrance animations
     * This creates a premium 'app-like' feel on page load.
     */
    links.forEach((link, index) => {
        // Set initial hidden state
        link.style.opacity = '0';

        // Trigger animation with cumulative delay
        setTimeout(() => {
            link.classList.add('stagger-reveal');
        }, 120 * index);
    });

    /**
     * Placeholder Interactivity
     * Handle clicks on '#' links to provide feedback during the development phase.
     */
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const destination = this.querySelector('.link-text').innerText;

            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                console.log(`%c Navigation Triggered: ${destination} `, 'background: #E50914; color: #fff; font-weight: bold;');

                // Optional: Provide a subtle visual feedback toast or alert
                // alert(`Link for ${destination} is not yet configured.`);
            }
        });
    });

    // Add a slight tilt effect on mouse move for a highly interactive feel (Desktop only)
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            const amount = 5;
            const x = (e.clientX / window.innerWidth) * 2 * amount - amount;
            const y = (e.clientY / window.innerHeight) * 2 * amount - amount;

            document.querySelector('.app-wrapper').style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
        });
    }
});