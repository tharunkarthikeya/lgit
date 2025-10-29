document.addEventListener('DOMContentLoaded', function(){
  // Year in footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  if(navToggle && siteNav){
    navToggle.addEventListener('click', function(){
      const expanded = siteNav.style.display === 'flex';
      siteNav.style.display = expanded ? 'none' : 'flex';
      siteNav.style.flexDirection = 'column';
      siteNav.style.gap = '0';
      this.setAttribute('aria-expanded', String(!expanded));
    });
  }

  // Simple contact form handling
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name')?.toString().trim();
      const email = data.get('email')?.toString().trim();
      const message = data.get('message')?.toString().trim();
      if(!name || !email || !message){
        status.textContent = 'Please fill out all fields.';
        status.style.color = 'crimson';
        return;
      }
      // Simulate successful send
      status.textContent = 'Thanks — your message was submitted!';
      status.style.color = 'green';
      form.reset();
    });
  }
});
