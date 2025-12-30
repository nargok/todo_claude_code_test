const UIManager = {
  elements: {},

  init() {
    this.cacheElements();
    this.addEventListeners();
  },

  cacheElements() {
    this.elements = {
      todoForm: document.getElementById('todoForm'),
      todoInput: document.getElementById('todoInput'),
      todoList: document.getElementById('todoList'),
      emptyState: document.getElementById('emptyState'),
      taskCount: document.getElementById('taskCount'),
      completedCount: document.getElementById('completedCount')
    };
  },

  addEventListeners() {
    this.elements.todoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleAddTodo();
    });
  },

  handleAddTodo() {
    const title = this.getTodoInput();

    if (!title.trim()) {
      this.showInputError();
      return;
    }

    const result = TodoManager.addTodo(title);

    if (result.success) {
      this.clearInput();
      this.render();
      this.elements.todoInput.focus();
    } else {
      this.showInputError(result.error);
    }
  },

  handleDeleteTodo(id) {
    const result = TodoManager.deleteTodo(id);

    if (result.success) {
      this.render();
    } else {
      console.error('Failed to delete todo:', result.error);
    }
  },

  handleToggleComplete(id) {
    const result = TodoManager.toggleComplete(id);

    if (result.success) {
      this.render();
    } else {
      console.error('Failed to toggle todo:', result.error);
    }
  },

  render() {
    const todos = TodoManager.getTodos();
    this.renderTodoList(todos);
    this.updateStats();
    this.toggleEmptyState(todos.length === 0);
  },

  renderTodoList(todos) {
    this.elements.todoList.innerHTML = '';

    todos.forEach(todo => {
      const todoElement = this.createTodoElement(todo);
      this.elements.todoList.appendChild(todoElement);
    });
  },

  createTodoElement(todo) {
    const li = document.createElement('li');
    li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    li.dataset.id = todo.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = todo.completed;
    checkbox.setAttribute('aria-label', `Mark "${todo.title}" as ${todo.completed ? 'incomplete' : 'complete'}`);
    checkbox.addEventListener('change', () => this.handleToggleComplete(todo.id));

    const label = document.createElement('label');
    label.className = 'todo-label';
    label.textContent = todo.title;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '×';
    deleteBtn.setAttribute('aria-label', `Delete "${todo.title}"`);
    deleteBtn.addEventListener('click', () => this.handleDeleteTodo(todo.id));

    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(deleteBtn);

    return li;
  },

  updateStats() {
    const stats = TodoManager.getStats();

    const taskText = stats.total === 1 ? 'task' : 'tasks';
    this.elements.taskCount.textContent = `${stats.total} ${taskText}`;
    this.elements.completedCount.textContent = `${stats.completed} completed`;
  },

  toggleEmptyState(show) {
    this.elements.emptyState.style.display = show ? 'block' : 'none';
    this.elements.todoList.style.display = show ? 'none' : 'block';
  },

  getTodoInput() {
    return this.elements.todoInput.value;
  },

  clearInput() {
    this.elements.todoInput.value = '';
  },

  showInputError(message = 'Please enter a task') {
    this.elements.todoInput.classList.add('error');
    this.elements.todoInput.setAttribute('placeholder', message);

    setTimeout(() => {
      this.elements.todoInput.classList.remove('error');
      this.elements.todoInput.setAttribute('placeholder', 'Add a new task...');
    }, 2000);
  }
};
