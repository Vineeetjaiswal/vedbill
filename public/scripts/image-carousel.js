document.addEventListener('DOMContentLoaded', () => {
    const imageCarousel = document.querySelector('.image-carousel');
    const imageTrack = document.querySelector('.image-track');

    if (!imageCarousel || !imageTrack) {
        console.error('Image carousel elements not found');
        return;
    }

    // Pause/Resume functionality
    let isPaused = false;
    
    imageCarousel.addEventListener('mouseenter', () => {
        imageTrack.classList.add('paused');
        isPaused = true;
    });

    imageCarousel.addEventListener('mouseleave', () => {
        imageTrack.classList.remove('paused');
        isPaused = false;
    });

    // Touch support for mobile devices
    let touchStartX = 0;
    let touchEndX = 0;

    imageCarousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    imageCarousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (touchEndX < touchStartX) {
            // Swiped left, pause carousel
            imageTrack.classList.add('paused');
            isPaused = true;
        } else if (touchEndX > touchStartX) {
            // Swiped right, resume carousel
            imageTrack.classList.remove('paused');
            isPaused = false;
        }
    }

    // Click to pause/resume
    imageCarousel.addEventListener('click', () => {
        if (isPaused) {
            imageTrack.classList.remove('paused');
            isPaused = false;
        } else {
            imageTrack.classList.add('paused');
            isPaused = true;
        }
    });

    // Duplicate images for seamless infinite scroll
    const images = imageTrack.querySelectorAll('img');
    images.forEach(img => {
        const clone = img.cloneNode(true);
        imageTrack.appendChild(clone);
    });

    // Responsive resize
    function handleResize() {
        const screenWidth = window.innerWidth;
        const images = imageTrack.querySelectorAll('img');
        
        if (screenWidth <= 768) {
            images.forEach(img => {
                img.style.width = '300px';
                img.style.height = '424px';
            });
        } else {
            images.forEach(img => {
                img.style.width = '424px';
                img.style.height = '600px';
            });
        }
    }

    // Initial resize and add resize listener
    handleResize();
    window.addEventListener('resize', handleResize);

    // Debugging
    console.log('Image Carousel Initialized');
});
