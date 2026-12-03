const preview = document.getElementById('preview');

document.querySelectorAll('sup[data-image]').forEach(sup => {
  sup.addEventListener('mouseenter', () => {
    preview.src = sup.dataset.image;
    preview.style.display = 'block';
  });

  sup.addEventListener('mouseleave', () => {
    preview.style.display = 'none';
  });
});

document.querySelectorAll('sup[data-footnote]').forEach(sup => {
    const note = document.getElementById(sup.dataset.footnote);
  
    sup.addEventListener('mouseenter', () => note.classList.add('active'));
    sup.addEventListener('mouseleave', () => note.classList.remove('active'));
  });