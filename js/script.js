// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Image click handlers for placeholders
  const placeholderImages = document.querySelectorAll('.placeholder-img');

  placeholderImages.forEach(img => {
    img.addEventListener('click', function() {
      alert('Image clicked: ' + this.alt + '\n\nReplace this with your actual image file: ' + this.src);
    });
  });

  // Player image click handlers
  const playerImages = document.querySelectorAll('.player-img');

  playerImages.forEach(img => {
    img.addEventListener('click', function() {
      alert('Player: ' + this.alt + '\n\nAdd your player photo to: ' + this.src);
    });
  });

  // Add a simple animation to hero stats on load
  const statCards = document.querySelectorAll('.stat-card');

  statCards.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 200);
  });
});

// Initial styles for animation
document.addEventListener('DOMContentLoaded', function() {
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
});