document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  if(navToggle){
    navToggle.addEventListener('click', function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }

  // trigger entrance animations
  document.body.classList.add('is-loaded');
  setTimeout(()=>{
    document.querySelectorAll('.logo--standout').forEach(el=>el.classList.add('is-active'))
  },800);
});

function sendMail(event){
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if(!name || !email || !message){
    alert('Please fill in all required fields.');
    return false;
  }

  const subject = encodeURIComponent('Website enquiry from ' + name);
  const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);

  // Open the user's email client (no backend)
  window.location.href = `mailto:emmaanuelakakpo@gmail.com?subject=${subject}&body=${body}`;
  return false;
}

function newsletterSubmit(e){
  // open mailto with subscription request
  e.preventDefault();
  const email = document.getElementById('email-news').value.trim();
  if(!email){ alert('Please enter your email.'); return false; }
  const subj = encodeURIComponent('Newsletter subscription');
  const bod = encodeURIComponent('Please add me to the newsletter: ' + email);
  window.location.href = `mailto:emmaanuelakakpo@gmail.com?subject=${subj}&body=${bod}`;
  return false;
}

// Register service worker for PWA
if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{
    navigator.serviceWorker.register('/sw.js').then(reg=>{
      console.log('ServiceWorker registered', reg.scope);
    }).catch(err=>console.warn('ServiceWorker registration failed', err));
  });
}