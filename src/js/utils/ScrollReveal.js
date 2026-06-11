export class ScrollReveal {
  constructor() {
    this.observerOptions = {
      root: null,
      rootMargin: "50px",
      threshold: 0,
    };

    this.observer = new IntersectionObserver(
      this.handleIntersect.bind(this),
      this.observerOptions,
    );
    this.init();
  }

  init() {
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => this.observer.observe(el));
  }

  handleIntersect(entries, observer) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }

  update() {
    setTimeout(() => {
      this.init();
    }, 100);
  }
}
