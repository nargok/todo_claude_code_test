const StorageManager = {
  STORAGE_KEY: 'todos',

  save(todos) {
    try {
      const serialized = JSON.stringify(todos);
      localStorage.setItem(this.STORAGE_KEY, serialized);
      return { success: true };
    } catch (error) {
      console.error('Failed to save todos to localStorage:', error);

      if (error.name === 'QuotaExceededError') {
        console.warn('localStorage quota exceeded. Consider cleaning old data.');
        return { success: false, error: 'Storage quota exceeded' };
      }

      return { success: false, error: error.message };
    }
  },

  load() {
    try {
      const serialized = localStorage.getItem(this.STORAGE_KEY);

      if (!serialized) {
        return [];
      }

      const todos = JSON.parse(serialized);

      if (!Array.isArray(todos)) {
        console.warn('Invalid todos data in localStorage. Returning empty array.');
        return [];
      }

      return todos;
    } catch (error) {
      console.error('Failed to load todos from localStorage:', error);
      return [];
    }
  },

  clear() {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      return { success: true };
    } catch (error) {
      console.error('Failed to clear todos from localStorage:', error);
      return { success: false, error: error.message };
    }
  },

  isAvailable() {
    try {
      const testKey = '__storage_test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }
};
