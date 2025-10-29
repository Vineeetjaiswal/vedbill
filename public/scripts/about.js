document.addEventListener('DOMContentLoaded', () => {
    // Optional: Add any page-specific interactivity here
    const features = document.querySelectorAll('.about-features li');
    
    features.forEach(feature => {
        feature.addEventListener('mouseenter', () => {
            feature.style.transform = 'scale(1.05)';
            feature.style.transition = 'transform 0.3s ease';
        });

        feature.addEventListener('mouseleave', () => {
            feature.style.transform = 'scale(1)';
        });
    });
});
