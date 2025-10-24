const addButton = document.querySelector('.add-button');
const todo = document.getElementById('todo');
const doing = document.getElementById('doing');
const done = document.getElementById('done');

// Загружаем сохранённые задачи
loadTasks();

// Добавление новой задачи
addButton.addEventListener('click', () => {
  const text = prompt('Введите задачу:');
  if (!text) return;

  const task = createTaskElement(text);
  todo.appendChild(task);
  saveTasks();
});

// Создание DOM-элемента задачи
function createTaskElement(text) {
  const task = document.createElement('div');
  task.className = 'task';
  task.draggable = true;

  const span = document.createElement('span');
  span.textContent = text;

  const delBtn = document.createElement('button');
  delBtn.textContent = '🗑';
  delBtn.className = 'delete-btn';
  delBtn.addEventListener('click', () => {
    task.remove();
    saveTasks();
  });

  task.appendChild(span);
  task.appendChild(delBtn);
  addDragEvents(task);
  return task;
}

// Привязка событий перетаскивания
function addDragEvents(task) {
  task.addEventListener('dragstart', e => {
    e.target.classList.add('dragging');
  });

  task.addEventListener('dragend', e => {
    e.target.classList.remove('dragging');
    saveTasks();
  });
}

// Обработчики для колонок
[todo, doing, done].forEach(column => {
  column.addEventListener('dragover', e => e.preventDefault());
  column.addEventListener('drop', e => {
    e.preventDefault();
    const dragging = document.querySelector('.dragging');
    if (dragging) column.appendChild(dragging);
    saveTasks();
  });
});

// Сохранение в localStorage
function saveTasks() {
  const data = {
    todo: Array.from(todo.querySelectorAll('.task span')).map(t => t.textContent),
    doing: Array.from(doing.querySelectorAll('.task span')).map(t => t.textContent),
    done: Array.from(done.querySelectorAll('.task span')).map(t => t.textContent)
  };
  localStorage.setItem('kanbanData', JSON.stringify(data));
}

// Загрузка из localStorage
function loadTasks() {
  const data = JSON.parse(localStorage.getItem('kanbanData'));
  if (!data) return;

  for (const [columnId, tasks] of Object.entries(data)) {
    const column = document.getElementById(columnId);
    tasks.forEach(text => {
      const task = createTaskElement(text);
      column.appendChild(task);
    });
  }
}
