export class Router {
  constructor(routes) {
    this.routes = routes;
    this.currentView = null;
    this.appRoot = document.getElementById('app-root');
    
    window.addEventListener('hashchange', this.navigate.bind(this));
    
    // Initial route
    this.navigate();
  }

  navigate() {
    let hash = window.location.hash || '#home';
    if (!this.routes[hash]) hash = '#home';
    
    // Cleanup old view
    if (this.currentView && typeof this.currentView.destroy === 'function') {
      this.currentView.destroy();
    }
    
    // Fade out/in animation sequence
    this.appRoot.classList.remove('page-enter');
    // flush css
    void this.appRoot.offsetWidth;
    this.appRoot.classList.add('page-enter');

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if(link.getAttribute('href') === hash) link.classList.add('active');
    });

    const routeAction = this.routes[hash];
    this.currentView = routeAction(); // This should return the instantiated (or setup) view object
  }
}
