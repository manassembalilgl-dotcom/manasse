if (window.location.pathname === '/index.html' || window.location.pathname === '/') {
    // Afficher l'animation
    document.querySelector('.intro-animation').style.display = 'flex';
    
    // Stocker dans sessionStorage que l'animation a été vue
    sessionStorage.setItem('animationSeen', 'true');
} else {
    // Cacher l'animation sur les autres pages
    document.querySelector('.intro-animation').style.display = 'none';
}