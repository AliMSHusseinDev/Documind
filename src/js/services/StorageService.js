export class StorageService {
  static get(key, defaultValue = null) {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : defaultValue;
    } catch(e) {
      console.warn("Storage warning: ", e);
      return defaultValue;
    }
  }

  static set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch(e) {
      console.warn("Storage warning: ", e);
    }
  }
  
  static append(key, item) {
    const list = this.get(key, []);
    list.unshift(item); // prepend
    if(list.length > 50) list.pop(); // keep last 50
    this.set(key, list);
    return list;
  }
}
