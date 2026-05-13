window.addEventListener('load', () => {
  document.body.classList.remove('loading');
  document.body.classList.add('loaded');

  const title = document.getElementById('title');
    if (title) {
      title.scrollIntoView({ behavior: 'auto'});
    }
});

window.addEventListener('DOMContentLoaded', () => {
  let isAnimating = false;

  const totalSteps = 6; // например
  const header = document.getElementById('globalHeader');
  const progress = document.querySelector('.progress');

  function updateProgress(step) {
    if (step === 0 || step === 7){
      header.classList.add('hidden'); // прячем на title
      header.classList.remove('vidno');
    } else {
      header.classList.remove('hidden');
      header.classList.add('vidno');
      progress.style.width = (step / totalSteps) * 100 + '%';
    }
  }

  // навешиваем на все кнопки с классом .nav-btn
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (isAnimating) return;

      const targetId = btn.dataset.target;
      const currentBlock = btn.closest('.block1, .block2, .block3, .block4, .block5, .block6, .block7, .block8');
      const nextBlock = document.getElementById(targetId);

      if (!currentBlock || !nextBlock) return;

      isAnimating = true;

      // Сначала скрываем текущий блок
      currentBlock.classList.remove('vidno');
      currentBlock.classList.add('nevidno');

      // обновляем прогресс (ещё до появления нового блока)
      const step = parseInt(nextBlock.dataset.step || "0", 10);
      updateProgress(step);

      // Ждём конца исчезновения
      const onFadeOut = (evt) => {
        if (evt.propertyName === 'opacity') {
          currentBlock.removeEventListener('transitionend', onFadeOut);

          // показываем новый блок
          nextBlock.classList.remove('nevidno');
          nextBlock.classList.add('vidno');

          // ждём конца его появления
          nextBlock.addEventListener('transitionend', (evt2) => {
            if (evt2.propertyName === 'opacity') {
              isAnimating = false;
            }
          }, { once: true });
        }
      };
      currentBlock.addEventListener('transitionend', onFadeOut);
    });
  });

  // при загрузке сразу обновляем прогресс
  updateProgress(0);
});
