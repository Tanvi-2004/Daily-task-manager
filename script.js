const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const completedTasks = document.getElementById('completedTasks');
const filterButtons = document.querySelectorAll('.filter-btn');

let tasks = [];

taskForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('taskName').value;
  const category = document.getElementById('taskCategory').value;
  const dueDate = document.getElementById('taskDueDate').value;

  const task = {
    id: Date.now(),
    name,
    category,
    dueDate,
    completed: false
  };

  tasks.push(task);
  renderTasks();
  taskForm.reset();
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    button.classList.add('active');
    renderTasks();
  });
});

function renderTasks() {
  const selectedCategory = document.querySelector('.filter-btn.active').dataset.category;

  taskList.innerHTML = '';
  completedTasks.innerHTML = '';

  const filteredTasks = tasks.filter(task => {
    return selectedCategory === 'all' || task.category === selectedCategory;
  });

  filteredTasks.forEach(task => {
    const taskElement = document.createElement('div');
    taskElement.className = 'task';

    taskElement.innerHTML = `
      <input type="checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}" />
      <span class="task-name ${task.completed ? 'completed' : ''}">${task.name}</span>
      <span class="task-meta">[${task.category}] - Due: ${task.dueDate}</span>
    `;

    const checkbox = taskElement.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', () => toggleTaskComplete(task.id));

    if (task.completed) {
      completedTasks.appendChild(taskElement);
    } else {
      taskList.appendChild(taskElement);
    }
  });
}

function toggleTaskComplete(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    renderTasks();
  }
}
