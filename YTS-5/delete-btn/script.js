const todoContainer = document.getElementById('todoContainer');
const deleteBtn = document.getElementById('deleteBtn');
const lid = document.getElementById('lid');
const paper = document.getElementById('paper');
const progress = document.getElementById('progress');
const btnText = document.getElementById('btnText');
const popup = document.getElementById('popup');

function setupTodoClicks() {
  const todos = todoContainer.querySelectorAll('.todo');
  todos.forEach((todo) => {
    if (!todo.dataset.clickBound) {
      todo.dataset.clickBound = true;
      todo.addEventListener('click', () => todo.classList.toggle('selected'));
      todo.setAttribute('tabindex', '0');
      todo.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          todo.classList.toggle('selected');
        }
      });
    }
  });
}
setupTodoClicks();

function showPopup(message = 'Todo deleted', ms = 1800) {
  popup.querySelector('.msg').textContent = message;
  popup.classList.add('show');
  setTimeout(() => popup.classList.remove('show'), ms);
}

function instantResetButton() {
  deleteBtn.classList.remove('deleted');
  btnText.textContent = 'Delete';
  progress.style.transition = 'none';
  progress.style.width = '0%';
  void progress.offsetHeight;
  progress.style.transition = 'width 4s linear';
  lid.style.transform = 'rotate(0deg)';
  paper.style.opacity = '0';
  paper.style.top = '-20px';
  paper.style.transform = 'rotate(0deg)';
}

deleteBtn.addEventListener('click', () => {
  if (deleteBtn.classList.contains('animating')) return;

  const selected = Array.from(todoContainer.querySelectorAll('.todo.selected'));
  if (selected.length === 0) return;

  deleteBtn.classList.add('animating');

  // Start progress bar
  progress.style.transition = 'width 4s linear';
  progress.style.width = '100%';

  // Start lid + paper animation simultaneously
  setTimeout(() => (lid.style.transform = 'rotate(-45deg)'), 300);

  setTimeout(() => {
    paper.style.opacity = '1';
    paper.style.top = '-5px';
    paper.style.transform = 'rotate(15deg)';
  }, 800);

  setTimeout(() => {
    paper.style.top = '12px';
    paper.style.opacity = '0';
    paper.style.transform = 'rotate(-15deg)';
  }, 1800);

  setTimeout(() => (lid.style.transform = 'rotate(0deg)'), 2000);

  // Wait until progress bar is fully filled (4s)
  setTimeout(() => {
    deleteBtn.classList.add('deleted');
    btnText.textContent = 'Deleted!';
    selected.forEach((t) => t.remove());
    showPopup('Deleted successfully!', 1800);

    setTimeout(() => {
      instantResetButton();
      deleteBtn.classList.remove('animating');
      setupTodoClicks();
    }, 1200);
  }, 4000); // wait full progress bar
});
