import { BaseView } from './BaseView.js';

export class HomeView extends BaseView {
  getTemplate() {
    return `
      <section class="hero reveal">
        <h1>Understand Any<br>Document in <span style="color: var(--violet);">Seconds</span></h1>
        <p>Your Personal AI Document Intelligence</p>
        <div class="hero-buttons">
          <button onclick="window.location.hash='#analyzer'" class="btn btn-primary">Analyze a Document <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i></button>
          <button onclick="window.location.hash='#student'" class="btn btn-outline" style="border-radius: 12px; border-color: rgba(255,255,255,0.1);">Student Mode <i data-lucide="graduation-cap" style="width: 16px; height: 16px;"></i></button>
        </div>
      </section>

      <section class="features-section">
        <div class="features-grid">
          <div class="glass-card reveal">
            <div class="icon-box" style="background: rgba(124, 58, 237, 0.1); width: 40px; height: 40px; border-radius: 8px;"><i data-lucide="file-text" style="width: 20px; height: 20px;"></i></div>
            <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem;">Instant Summary</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.5;">Get a clear, plain-English summary of any document in seconds.</p>
          </div>
          <div class="glass-card reveal" style="transition-delay: 100ms;">
            <div class="icon-box" style="background: rgba(124, 58, 237, 0.1); width: 40px; height: 40px; border-radius: 8px;"><i data-lucide="sparkles" style="width: 20px; height: 20px;"></i></div>
            <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem;">Key Insights</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.5;">Platoury AI extracts the most important facts, clauses, and data points.</p>
          </div>
          <div class="glass-card reveal" style="transition-delay: 200ms;">
             <div class="icon-box" style="background: rgba(124, 58, 237, 0.1); width: 40px; height: 40px; border-radius: 8px;"><i data-lucide="graduation-cap" style="width: 20px; height: 20px;"></i></div>
            <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem;">Student Mode</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.5;">Summaries and practice questions tailored for learners.</p>
          </div>
        </div>
      </section>

      <section class="how-it-works-preview reveal">
        <div class="glowing-wrapper">
          <h2 style="margin-bottom: 3.5rem;">How It Works</h2>
          <div class="steps-horizontal">
            <div class="step-item">
              <div class="step-circle">1</div>
              <h4>Upload</h4>
              <p>Drag and drop your PDF</p>
            </div>
            <div class="step-item">
              <div class="step-circle">2</div>
              <h4>Analyze</h4>
              <p>Platoury reads and comprehends</p>
            </div>
            <div class="step-item">
              <div class="step-circle">3</div>
              <h4>Understand</h4>
              <p>Get your results instantly</p>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}
