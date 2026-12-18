// In-memory MMKV stand-in for Jest (the native module is unavailable in tests).
class MMKV {
  constructor() {
    this.store = new Map();
  }

  set(key, value) {
    this.store.set(key, value);
  }

  getString(key) {
    return this.store.has(key) ? this.store.get(key) : undefined;
  }

  getBoolean() {
    return undefined;
  }

  getNumber() {
    return undefined;
  }

  contains(key) {
    return this.store.has(key);
  }

  delete(key) {
    this.store.delete(key);
  }

  clearAll() {
    this.store.clear();
  }
}

module.exports = { MMKV };
