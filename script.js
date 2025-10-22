// Vert Émeraude - Interactions
(function(){
  const nav = document.querySelector('.site-nav');
  const toggle = document.querySelector('.nav-toggle');
  const yearEl = document.getElementById('year');
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');

  // Year
  if(yearEl){ yearEl.textContent = new Date().getFullYear(); }

  // Mobile nav toggle
  if(toggle && nav){
    toggle.addEventListener('click', ()=>{
      nav.classList.toggle('open');
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
    });
    // Close on link click (mobile)
    nav.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', ()=> nav.classList.remove('open'));
    });
  }

  // Smooth scroll enhancement (offset for sticky header)
  document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener('click', (e)=>{
      const href = link.getAttribute('href');
      if(href && href.length > 1){
        const target = document.querySelector(href);
        if(target){
          e.preventDefault();
          const y = target.getBoundingClientRect().top + window.pageYOffset - 70;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    });
  });

  // Contact form (front-end only)
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      statusEl.textContent = '';

      const data = new FormData(form);
      const name = (data.get('name')||'').toString().trim();
      const email = (data.get('email')||'').toString().trim();
      const message = (data.get('message')||'').toString().trim();

      if(!name || !email || !message){
        statusEl.textContent = 'Merci de remplir tous les champs.';
        statusEl.style.color = '#b71c1c';
        return;
      }
      // Simple email check
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        statusEl.textContent = "L'email semble invalide.";
        statusEl.style.color = '#b71c1c';
        return;
      }

      // Simulate async submit
      statusEl.textContent = 'Envoi en cours…';
      statusEl.style.color = '#214a24';
      setTimeout(()=>{
        statusEl.textContent = 'Merci, votre message a bien été envoyé !';
        statusEl.style.color = '#1b5e20';
        form.reset();
      }, 900);
    });
  }
})();
