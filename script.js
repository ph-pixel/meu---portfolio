// GARANTE QUE O HTML CARREGOU
document.addEventListener("DOMContentLoaded", () => {

  // SCROLL SUAVE
  window.scrollToSection = function(id) {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth"
    });
  };

  // ANIMAÇÃO AO SCROLL
  const elements = document.querySelectorAll('.hidden');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('show');
      } else {
        entry.target.classList.remove('show'); // melhora fluidez
      }
    });
  });

  elements.forEach(el => observer.observe(el));


  // PARTICLES
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");

  function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  let particles = [];

  function createParticles(){
    particles = [];
    for(let i = 0; i < 100; i++){
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1,
        dx: (Math.random() - 0.5) * 0.5,
        dy: Math.random() * 1 + 0.2
      });
    }
  }

  createParticles();

  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      // reset quando sai da tela
      if(p.y > canvas.height){
        p.y = 0;
        p.x = Math.random() * canvas.width;
      }

      if(p.x > canvas.width || p.x < 0){
        p.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(draw);
  }

  draw();

});