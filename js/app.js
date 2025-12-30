document.addEventListener('DOMContentLoaded', () => {
  init();
});

function init() {
  if (!StorageManager.isAvailable()) {
    console.warn('localStorage is not available. Your todos will not persist between sessions.');
  }

  const savedTodos = StorageManager.load();

  TodoManager.init(savedTodos);

  UIManager.init();

  UIManager.render();

  console.log('TODO App initialized successfully');
  console.log(`Loaded ${savedTodos.length} todos from storage`);
}
