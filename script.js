
// Pequenos comportamentos interativos: alternância de navegação, lightbox, formulário de reserva -> WhatsApp

document.addEventListener('DOMContentLoaded', () => {
    // atualizar ano no rodapé
  document.getElementById('year').textContent = new Date().getFullYear();

    // alternância de navegação móvel
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  navToggle.addEventListener('click', () => nav.classList.toggle('show'));

    // rolagem suave para âncoras
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const targetId = a.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        if(nav.classList.contains('show')) nav.classList.remove('show');
      }
    });
  });

    // Lightbox para galeria de imagens
  const gallery = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  gallery?.querySelectorAll('img').forEach(img=>{
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || 'Imagem';
      lightbox.style.display = 'flex';
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox(){
    lightbox.style.display = 'none';
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e)=>{
    if(e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e)=> { if(e.key === 'Escape') closeLightbox(); });

    // Formulário de reserva via WhatsApp
  const reserveForm = document.getElementById('reserveForm');
  const reserveViaWhats = document.getElementById('reserveViaWhats');

  reserveForm?.addEventListener('submit', (e)=>{
    e.preventDefault();
//solicitação POST para o backend. Para demonstração, mostre uma confirmação simples.

    alert('Solicitação registrada. Entraremos em contato via WhatsApp para confirmar.');
    reserveForm.reset();
  });

  reserveViaWhats?.addEventListener('click', ()=>{
    const f = new FormData(reserveForm);
    const name = f.get('name') || '—';
    const phone = f.get('phone') || '—';
    const datetime = f.get('datetime') || '—';
    const people = f.get('people') || '—';
    const notes = f.get('notes') || '';

    const text = encodeURIComponent(`Olá Brasa & Corte — Reserva\nNome: ${name}\nTel: ${phone}\nData/Hora: ${datetime}\nPessoas: ${people}\nObservações: ${notes}`);
    const wa = `https://wa.me/5511999999999?text=${text}`;
    window.open(wa, '_blank');
  });
});
