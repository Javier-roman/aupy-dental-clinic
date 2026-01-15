document.addEventListener('DOMContentLoaded', () => {

  // --- EFECTO HIGHLIGHT EN EL TÍTULO ---
  const palabrasResaltadas = document.querySelectorAll('.resaltado');
  
  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        palabrasResaltadas.forEach((palabra, index) => {
          setTimeout(() => {
            palabra.classList.add('visible');
          }, index * 300);
        });
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.5 });

  const cabecera = document.querySelector('.cabecera');
  if (cabecera) observer.observe(cabecera);

  // --- TARJETAS 3D INTERACTIVAS ---
  const tarjetas3D = document.querySelectorAll('.tarjeta-3d');

  tarjetas3D.forEach(tarjeta => {
    tarjeta.addEventListener('mousemove', (e) => {
      const rect = tarjeta.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotX = ((y - centerY) / centerY) * -10;
      const rotY = ((x - centerX) / centerX) * 10;

      tarjeta.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.05)`;
    });

    tarjeta.addEventListener('mouseleave', () => {
      tarjeta.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
  });

  // --- PARTICULAS FLOTANTES EN WOW ---
  const contenedorWow = document.querySelector('.contenedor-wow');
  if (contenedorWow) {
    const numParticulas = 20;
    for (let i = 0; i < numParticulas; i++) {
      const particula = document.createElement('div');
      particula.classList.add('particle');

      const size = Math.random() * 20 + 5;
      particula.style.width = `${size}px`;
      particula.style.height = `${size}px`;
      particula.style.left = `${Math.random() * 100}%`;
      particula.style.animationDuration = `${Math.random() * 15 + 10}s`;
      particula.style.animationDelay = `${Math.random() * 5}s`;

      contenedorWow.appendChild(particula);
    }
  }
});


