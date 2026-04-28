const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('open');
  });
}

const container = document.getElementById('video-container');
const vid = document.getElementById('projectVideo');

if (container && vid) {
    container.addEventListener('click', function() {
        if (vid.paused) {
            vid.play();
            container.classList.add('playing');
        } else {
            vid.pause();
            container.classList.remove('playing');
        }
    });
    
    // Varmistetaan, että pysyy mykkänä
    vid.volume = 0;
}