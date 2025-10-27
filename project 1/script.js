let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const addTaskBtn = document.getElementById('addTaskBtn');
const titleInput = document.getElementById('taskTitle');
const descInput = document.getElementById('taskDesc');

const todoList = document.getElementById('todoList');
const inProgressList = document.getElementById('inProgressList');
const completedList = document.getElementById('completedList');

// Render all tasks
function renderTasks() {
  todoList.innerHTML = '';
  inProgressList.innerHTML = '';
  completedList.innerHTML = '';

  tasks.forEach(task => {
    const taskCard = document.createElement('div');
    taskCard.classList.add('task');
    taskCard.setAttribute('draggable', true);
    taskCard.setAttribute('data-id', task.id);
    taskCard.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.desc}</p>
      <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
    `;
    addDragEvents(taskCard);

    if (task.status === 'todo') todoList.appendChild(taskCard);
    else if (task.status === 'inprogress') inProgressList.appendChild(taskCard);
    else completedList.appendChild(taskCard);
  });
}

// Add a new task
addTaskBtn.addEventListener('click', () => {
  const title = titleInput.value.trim();
  const desc = descInput.value.trim();

  if (title === '' || desc === '') {
    alert('Please enter both title and description!');
    return;
  }

  const newTask = {
    id: Date.now(),
    title,
    desc,
    status: 'todo'
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  titleInput.value = '';
  descInput.value = '';
});

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

// Drag & Drop Functionality
function addDragEvents(taskCard) {
  taskCard.addEventListener('dragstart', () => {
    taskCard.classList.add('dragging');
  });

  taskCard.addEventListener('dragend', () => {
    taskCard.classList.remove('dragging');
    updateStatus();
  });
}

const columns = document.querySelectorAll('.task-list');

columns.forEach(column => {
  column.addEventListener('dragover', e => {
    e.preventDefault();
    const dragging = document.querySelector('.dragging');
    column.appendChild(dragging);
  });
});

function updateStatus() {
  const allTasks = document.querySelectorAll('.task');
  allTasks.forEach(taskEl => {
    const id = parseInt(taskEl.getAttribute('data-id'));
    const parentId = taskEl.parentElement.id;

    const status =
      parentId === 'todoList' ? 'todo' :
      parentId === 'inProgressList' ? 'inprogress' : 'completed';

    const task = tasks.find(t => t.id === id);
    if (task) task.status = status;
  });

  saveTasks();
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

renderTasks();
