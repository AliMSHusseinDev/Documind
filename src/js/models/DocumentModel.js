export class DocumentModel {
  constructor() {
    this.text = '';
    this.wordCount = 0;
    this.charCount = 0;
    this.listeners = [];
  }
  
  subscribe(listener) { this.listeners.push(listener); }
  notify() { this.listeners.forEach(l => l(this)); }
  
  setText(t) {
    this.text = t;
    this.wordCount = t ? t.trim().split(/\s+/).length : 0;
    this.charCount = t ? t.length : 0;
    this.notify();
  }
  
  clear() {
    this.setText('');
  }
}
