const list = document.getElementById('list');
const form = document.getElementById('form');
const input = document.getElementById('text');
const message = document.getElementById('message');
const count = document.getElementById('count');

let tasks = loadTasks();

// Load previously saved tasks. Invalid or unavailable storage falls back safely.
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');
    return Array.isArray(saved) ? saved.filter(item => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

// Save the current task list after every change.
function save() {
  try {
    localStorage.setItem('practice-tasks', JSON.stringify(tasks));
    return true;
  } catch {
    showMessage('Could not save in this browser. Check storage permissions.', true);
    return false;
  }
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
}

function render() {
  list.replaceChildren();
  count.textContent = `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'}`;

  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty-state';
    empty.textContent = 'No tasks yet. Add your first task above.';
    list.append(empty);
    return;
  }

  tasks.forEach((text, index) => {
    const row = document.createElement('li');
    row.className = 'task-row';

    const taskText = document.createElement('span');
    taskText.className = 'task-text';
    taskText.textContent = text;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'delete-button';
    button.textContent = 'Delete';
    button.setAttribute('aria-label', `Delete task: ${text}`);
    button.addEventListener('click', () => {
      tasks.splice(index, 1);
      save();
      render();
      showMessage('Task deleted.');
    });

    row.append(taskText, button);
    list.append(row);
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    showMessage('Please enter a task before adding.', true);
    input.focus();
    return;
  }

  tasks.push(text);
  save();
  render();
  input.value = '';
  input.focus();
  showMessage('Task added and saved.');
});

render();
