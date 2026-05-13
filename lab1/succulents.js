window.addEventListener('load', () => {
  const body = document.body;
  body.classList.add('fade-out');
  setTimeout(() => {
    body.classList.remove('loading', 'fade-out');
    body.classList.add('loaded');
  }, 200);
});

document.addEventListener('DOMContentLoaded', function() {
  const elements = document.querySelectorAll('.slideRight');
  const elements2 = document.querySelectorAll('.slideLeft');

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

  elements2.forEach(el2 =>{
    observer.observe(el2);
  })
});