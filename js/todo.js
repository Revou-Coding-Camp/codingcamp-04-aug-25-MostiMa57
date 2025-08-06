const todoForm = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const filterDate = document.getElementById('filter-date');
const todoList = document.getElementById('todo-list');
const deleteSelectedBtn = document.getElementById('delete-selected');

let todos = [];

function renderTodos() {
  todoList.innerHTML = '';
  const filter = filterDate.value;
  todos
    .filter(todo => !filter || todo.date === filter)
    .forEach((todo, index) => {
      const li = document.createElement('li');
      li.className = 'flex justify-between items-center bg-gray-700 text-white px-4 py-2 rounded-xl shadow';

      li.innerHTML = `
        <div class="flex items-center gap-2">
          <input type="checkbox" class="select-task" data-index="${index}">
          <div class="flex flex-col">
            <span class="font-medium">${todo.text}</span>
            <span class="text-sm text-gray-300">${todo.date}</span>
          </div>
        </div>
        <div class="flex gap-2">
          <button onclick="editTodo(${index})" class="text-blue-400 hover:text-blue-600">Edit</button>
          <button onclick="deleteTodo(${index})" class="text-red-400 hover:text-red-600">Delete</button>
        </div>
      `;
      todoList.appendChild(li);
    });
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

function editTodo(index) {
  const newText = prompt("Edit your task:", todos[index].text);
  if (newText) {
    todos[index].text = newText;
    renderTodos();
  }
}

todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  const date = dateInput.value;
  if (text && date) {
    todos.push({ text, date });
    taskInput.value = '';
    dateInput.value = '';
    renderTodos();
  }
});

filterDate.addEventListener('input', renderTodos);

deleteSelectedBtn.addEventListener('click', () => {
  const checkboxes = document.querySelectorAll('.select-task:checked');
  const indexesToDelete = Array.from(checkboxes).map(cb => parseInt(cb.dataset.index));
  todos = todos.filter((_, index) => !indexesToDelete.includes(index));
  renderTodos();
});
