window.addEventListener('load', () => {
  document.body.classList.remove('loading');
  document.body.classList.add('loaded');
});

document.addEventListener('DOMContentLoaded', function() {
  const elements = document.querySelectorAll('.block1Text');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active'); // запускаем анимацию
        observer.unobserve(entry.target); // если нужно анимировать один раз
      }
    });
  }, {
    threshold: 0.5 // элемент считается видимым, если 10% его видно
  });

  elements.forEach(el => {
    observer.observe(el);
  });
});