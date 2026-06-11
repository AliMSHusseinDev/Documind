export class ParticleEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.init();
    
    window.addEventListener('resize', this.resize.bind(this));
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  resize() {
    const oldWidth = this.canvas.width || window.innerWidth || 1;
    const oldHeight = this.canvas.height || window.innerHeight || 1;
    
    const newWidth = window.innerWidth;
    const newHeight = window.innerHeight;
    
    this.canvas.width = newWidth;
    this.canvas.height = newHeight;
    
    const numParticles = Math.floor(Math.min((newWidth * newHeight) / 10000, 100));
    
    // Scale existing particles to new dimensions to avoid glitchy jumping during zoom/resize
    if (this.particles.length > 0) {
      const scaleX = newWidth / oldWidth;
      const scaleY = newHeight / oldHeight;
      
      for (let i = 0; i < this.particles.length; i++) {
        this.particles[i].x *= scaleX;
        this.particles[i].y *= scaleY;
      }
    }
    
    // Adjust particle count dynamically without resetting active positions
    if (this.particles.length < numParticles) {
      const toAdd = numParticles - this.particles.length;
      for (let i = 0; i < toAdd; i++) {
        this.particles.push(this.generateParticle(newWidth, newHeight));
      }
    } else if (this.particles.length > numParticles) {
      this.particles.length = numParticles;
    }
  }

  init() {
    this.resize();
  }

  generateParticle(width, height) {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(Math.random() * 0.5 + 0.2),
      size: Math.random() * 2 + 1,
      color: Math.random() > 0.5 ? 'rgba(124, 58, 237, 0.8)' : 'rgba(6, 182, 212, 0.7)'
    };
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      
      if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
      // Reset to bottom if they go off top
      if (p.y < -50) {
          p.y = this.canvas.height + 50;
          p.x = Math.random() * this.canvas.width;
      }
      
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.fill();
      
      // Connect nearby particles
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 120) {
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `rgba(255, 255, 255, ${0.15 - dist / 1000})`;
          this.ctx.stroke();
        }
      }
    }
    requestAnimationFrame(this.animate);
  }
}
