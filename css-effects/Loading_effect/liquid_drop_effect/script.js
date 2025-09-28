// Add floating particles for extra visual appeal
function createParticle() {
  const container = document.querySelector('.container');
  const particle = document.createElement('div');
  particle.className = 'particle';

  particle.style.left = Math.random() * 100 + '%';
  particle.style.animationDelay = Math.random() * 2 + 's';
  particle.style.animationDuration = Math.random() * 3 + 2 + 's';

  container.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 5000);
}

// Create particles periodically
setInterval(createParticle, 300);
