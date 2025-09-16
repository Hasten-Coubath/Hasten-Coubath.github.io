// Espera todo o conteúdo da página carregar
document.addEventListener('DOMContentLoaded', function() {

  // --- LÓGICA DA TELA DE INTRODUÇÃO ---
  const textToType = "Bem-vindo(a) ao meu portfólio!";
  const typingElement = document.getElementById("typing-text");
  let i = 0;
  function typeWriter() {
    if (i < textToType.length) {
      typingElement.innerHTML += textToType.charAt(i);
      i++;
      setTimeout(typeWriter, 80);
    }
  }
  typeWriter();

  document.getElementById("start-btn").addEventListener("click", () => {
    const intro = document.getElementById("intro");
    const main = document.getElementById("main-content");

    intro.classList.add("fade-out");
  
    setTimeout(() => {
      intro.style.display = 'none';
      main.classList.remove("hidden");
      document.body.style.overflow = "auto";
    }, 1000); 
  });


  // --- CÓDIGO PARA ROLAGEM SUAVE ---
  const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', function(event) {
      event.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // --- CÓDIGO PARA O MODO CLARO/ESCURO ---
  const themeToggle = document.querySelector('#checkbox');

  themeToggle.addEventListener('change', function() {
    document.body.classList.toggle('light-mode');
  });

  // --- CÓDIGO PARA O MENU HAMBÚRGUER RESPONSIVO ---
  const hamburger = document.querySelector('.hamburger-menu');
  const navMenu = document.querySelector('.main-nav');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
  
});