const TodoManager = {
  todos: [],

  init(initialTodos = []) {
    this.todos = initialTodos;
  },

  addTodo(title) {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return { success: false, error: 'Title cannot be empty' };
    }

    const newTodo = {
      id: Date.now(),
      title: trimmedTitle,
      completed: false,
      createdAt: Date.now(),
      completedAt: null
    };

    this.todos = [...this.todos, newTodo];
    this.persist();

    return { success: true, todo: newTodo };
  },

  deleteTodo(id) {
    const initialLength = this.todos.length;
    this.todos = this.todos.filter(todo => todo.id !== id);

    if (this.todos.length === initialLength) {
      return { success: false, error: 'Todo not found' };
    }

    this.persist();
    return { success: true };
  },

  toggleComplete(id) {
    const todo = this.todos.find(todo => todo.id === id);

    if (!todo) {
      return { success: false, error: 'Todo not found' };
    }

    this.todos = this.todos.map(t => {
      if (t.id === id) {
        return {
          ...t,
          completed: !t.completed,
          completedAt: !t.completed ? Date.now() : null
        };
      }
      return t;
    });

    this.persist();
    return { success: true, todo: this.todos.find(t => t.id === id) };
  },

  getTodos() {
    return [...this.todos];
  },

  getTodo(id) {
    return this.todos.find(todo => todo.id === id);
  },

  updateTodo(id, updates) {
    const todo = this.todos.find(todo => todo.id === id);

    if (!todo) {
      return { success: false, error: 'Todo not found' };
    }

    this.todos = this.todos.map(t => {
      if (t.id === id) {
        return { ...t, ...updates };
      }
      return t;
    });

    this.persist();
    return { success: true, todo: this.todos.find(t => t.id === id) };
  },

  getStats() {
    const total = this.todos.length;
    const completed = this.todos.filter(todo => todo.completed).length;
    const pending = total - completed;

    return { total, completed, pending };
  },

  persist() {
    if (StorageManager.isAvailable()) {
      const result = StorageManager.save(this.todos);
      if (!result.success) {
        console.error('Failed to persist todos:', result.error);
      }
    } else {
      console.warn('localStorage not available. Changes will not persist.');
    }
  },

  clear() {
    this.todos = [];
    this.persist();
    return { success: true };
  }
};
