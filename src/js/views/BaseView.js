export class BaseView {
  constructor(rootContainerClass) {
    this.root = document.querySelector(rootContainerClass) || document.getElementById('app-root');
    this.elements = {};
  }

  render() {
    this.root.innerHTML = this.getTemplate();
    this.bindEvents();
    this.afterRender();
  }

  getTemplate() {
    return ``;
  }

  bindEvents() {
    // Abstract
  }

  afterRender() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  destroy() {
    this.root.innerHTML = '';
  }
}
