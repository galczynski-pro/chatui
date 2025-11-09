/**
 * Storage Manager - IndexedDB + LocalStorage
 * Handles persistent storage for projects, prompts, chat history
 */

export class Storage {
  constructor() {
    this.dbName = 'CodePromptEngineerDB';
    this.dbVersion = 1;
    this.db = null;
    this.init();
  }

  /**
   * Initialize IndexedDB
   */
  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.dbVersion);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        // Projects store
        if (!db.objectStoreNames.contains('projects')) {
          const projectStore = db.createObjectStore('projects', {
            keyPath: 'id',
            autoIncrement: true
          });
          projectStore.createIndex('name', 'name', { unique: false });
          projectStore.createIndex('timestamp', 'timestamp', { unique: false });
        }

        // Prompts store
        if (!db.objectStoreNames.contains('prompts')) {
          const promptStore = db.createObjectStore('prompts', {
            keyPath: 'id',
            autoIncrement: true
          });
          promptStore.createIndex('name', 'name', { unique: false });
          promptStore.createIndex('category', 'category', { unique: false });
        }

        // Chat history store
        if (!db.objectStoreNames.contains('chats')) {
          const chatStore = db.createObjectStore('chats', {
            keyPath: 'id',
            autoIncrement: true
          });
          chatStore.createIndex('timestamp', 'timestamp', { unique: false });
        }

        // Code snippets store
        if (!db.objectStoreNames.contains('snippets')) {
          const snippetStore = db.createObjectStore('snippets', {
            keyPath: 'id',
            autoIncrement: true
          });
          snippetStore.createIndex('language', 'language', { unique: false });
          snippetStore.createIndex('timestamp', 'timestamp', { unique: false });
        }
      };
    });
  }

  /**
   * Save data to a store
   * @param {string} storeName - Store name
   * @param {object} data - Data to save
   * @returns {Promise<number>} - ID of saved item
   */
  async save(storeName, data) {
    await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.add({
        ...data,
        timestamp: Date.now()
      });

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get item by ID
   * @param {string} storeName - Store name
   * @param {number} id - Item ID
   * @returns {Promise<object>} - Retrieved item
   */
  async get(storeName, id) {
    await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.get(id);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get all items from store
   * @param {string} storeName - Store name
   * @returns {Promise<Array>} - All items
   */
  async getAll(storeName) {
    await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Update item
   * @param {string} storeName - Store name
   * @param {object} data - Data with id field
   * @returns {Promise<number>} - Updated ID
   */
  async update(storeName, data) {
    await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put({
        ...data,
        updatedAt: Date.now()
      });

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Delete item by ID
   * @param {string} storeName - Store name
   * @param {number} id - Item ID
   * @returns {Promise<void>}
   */
  async delete(storeName, id) {
    await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(id);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Clear entire store
   * @param {string} storeName - Store name
   * @returns {Promise<void>}
   */
  async clear(storeName) {
    await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.clear();

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Search items by index
   * @param {string} storeName - Store name
   * @param {string} indexName - Index name
   * @param {any} value - Value to search
   * @returns {Promise<Array>} - Matching items
   */
  async searchByIndex(storeName, indexName, value) {
    await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const index = store.index(indexName);
      const request = index.getAll(value);

      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Ensure DB is initialized
   */
  async ensureDB() {
    if (!this.db) {
      await this.init();
    }
  }

  // ========== LocalStorage Helpers ==========

  /**
   * Save to localStorage
   * @param {string} key - Key
   * @param {any} value - Value (will be JSON stringified)
   */
  setLocal(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('LocalStorage save error:', error);
    }
  }

  /**
   * Get from localStorage
   * @param {string} key - Key
   * @param {any} defaultValue - Default if not found
   * @returns {any} - Parsed value
   */
  getLocal(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('LocalStorage get error:', error);
      return defaultValue;
    }
  }

  /**
   * Remove from localStorage
   * @param {string} key - Key
   */
  removeLocal(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('LocalStorage remove error:', error);
    }
  }

  /**
   * Clear all localStorage
   */
  clearLocal() {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('LocalStorage clear error:', error);
    }
  }
}

export default Storage;
