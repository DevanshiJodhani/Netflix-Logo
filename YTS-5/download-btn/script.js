const btn = document.getElementById('downloadBtn');
const btnText = btn.querySelector('.btn-text');
const icon = btn.querySelector('.icon');

btn.addEventListener('click', () => {
  if (btn.classList.contains('loading')) return;

  icon.className = 'bx bx-download icon';
  btn.classList.add('flying');
  btnText.textContent = 'Please wait';

  setTimeout(() => {
    btn.classList.remove('flying');
    icon.className = 'bx bx-pause icon';
    btn.classList.add('paused');
    btn.classList.add('loading');
  }, 500);

  setTimeout(() => {
    btn.classList.remove('loading');
    btn.classList.remove('paused');
    icon.className = 'bx bx-check icon';
    btn.classList.add('flying-in');
    btnText.textContent = 'Open File';

    setTimeout(() => {
      btn.classList.remove('flying-in');
    }, 500);
  }, 4500);
});
