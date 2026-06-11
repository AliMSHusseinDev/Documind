import { BaseView } from './BaseView.js';

export class HowItWorksView extends BaseView {
  getTemplate() {
    return `
      <section class="hero reveal">
        <h1>How Platoury <span style="color: var(--violet);">Works</span></h1>
        <p>Understand the technology behind instant document analysis.</p>
      </section>

      <section class="features-section reveal">
        <div class="features-grid" style="grid-template-columns: repeat(3, 1fr);">
          <div class="glass-card">
            <div class="icon-box" style="background: rgba(124, 58, 237, 0.1); width: 40px; height: 40px; border-radius: 8px; display: flex; align-items: center; justify-content: center;"><i data-lucide="brain-circuit" style="width: 20px; height: 20px; color: var(--violet);"></i></div>
            <div class="card-content-relative">
              <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; margin-top: 1rem;">AI Understanding</h3>
              <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.5;">Platoury reads your full document and comprehends context, not just keywords.</p>
            </div>
          </div>
          <div class="glass-card">
            <div class="icon-box" style="background: rgba(124, 58, 237, 0.1); width: 40px; height: 40px; border-radius: 8px; display: flex; align-items: center; justify-content: center;"><i data-lucide="shield-check" style="width: 20px; height: 20px; color: var(--violet);"></i></div>
            <div class="card-content-relative">
              <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; margin-top: 1rem;">Your Privacy</h3>
              <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.5;">Your document is sent directly to Platoury and is never stored on any server. Nothing is saved.</p>
            </div>
          </div>
          <div class="glass-card">
            <div class="icon-box" style="background: rgba(124, 58, 237, 0.1); width: 40px; height: 40px; border-radius: 8px; display: flex; align-items: center; justify-content: center;"><i data-lucide="zap" style="width: 20px; height: 20px; color: var(--violet);"></i></div>
            <div class="card-content-relative">
              <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; margin-top: 1rem;">Instant Results</h3>
              <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.5;">Analysis is returned in seconds, no waiting queues.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="how-it-works-preview reveal">
        <div class="glowing-wrapper" style="text-align: left;">
          <h2 style="text-align:center; margin-bottom: 3rem;">From Upload to Results in Seconds</h2>
          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 2rem;">
            <div class="step" style="display: flex; gap: 1rem; align-items: flex-start; padding: 0;">
              <span style="background: rgba(124, 58, 237, 0.1); color: var(--violet); width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0;">1</span>
              <div>
                <h4 style="margin-bottom: 0.25rem;">Select Workspace</h4>
                <p style="color: var(--text-muted); font-size: 0.9rem;">Choose Analyzer or Student Mode.</p>
              </div>
            </div>
            <div class="step" style="display: flex; gap: 1rem; align-items: flex-start; padding: 0;">
              <span style="background: rgba(124, 58, 237, 0.1); color: var(--violet); width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0;">2</span>
              <div>
                <h4 style="margin-bottom: 0.25rem;">Upload Material</h4>
                <p style="color: var(--text-muted); font-size: 0.9rem;">Securely drop your PDF or text file.</p>
              </div>
            </div>
            <div class="step" style="display: flex; gap: 1rem; align-items: flex-start; padding: 0;">
              <span style="background: rgba(124, 58, 237, 0.1); color: var(--violet); width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0;">3</span>
              <div>
                <h4 style="margin-bottom: 0.25rem;">Define Focus</h4>
                <p style="color: var(--text-muted); font-size: 0.9rem;">Set requirements for precision.</p>
              </div>
            </div>
            <div class="step" style="display: flex; gap: 1rem; align-items: flex-start; padding: 0;">
              <span style="background: rgba(124, 58, 237, 0.1); color: var(--violet); width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0;">4</span>
              <div>
                <h4 style="margin-bottom: 0.25rem;">Initiate Analysis</h4>
                <p style="color: var(--text-muted); font-size: 0.9rem;">Click to generate instant results.</p>
              </div>
            </div>
            <div class="step" style="display: flex; gap: 1rem; align-items: flex-start; padding: 0;">
              <span style="background: rgba(124, 58, 237, 0.1); color: var(--violet); width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0;">5</span>
              <div>
                <h4 style="margin-bottom: 0.25rem;">Review Insights</h4>
                <p style="color: var(--text-muted); font-size: 0.9rem;">Explore detailed output in real-time.</p>
              </div>
            </div>
            <div class="step" style="display: flex; gap: 1rem; align-items: flex-start; padding: 0;">
              <span style="background: rgba(124, 58, 237, 0.1); color: var(--violet); width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0;">6</span>
              <div>
                <h4 style="margin-bottom: 0.25rem;">Actionable Output</h4>
                <p style="color: var(--text-muted); font-size: 0.9rem;">Export, copy, or download your data.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="faq-container reveal">
        <h2 style="text-align:center; margin-bottom: 3rem;">Frequently Asked Questions</h2>
        
        <div class="faq-item">
          <button class="faq-question">What file types are supported? <span><i data-lucide="chevron-down"></i></span></button>
          <div class="faq-answer"><p>We currently support standard text (.txt), Markdown (.md), PDF documents (.pdf), and Word documents (.docx).</p></div>
        </div>
        
        <div class="faq-item">
          <button class="faq-question">Is there a file size limit? <span><i data-lucide="chevron-down"></i></span></button>
          <div class="faq-answer"><p>Yes, for optimal performance, the maximum file size recommended is 50MB per document.</p></div>
        </div>
        
        <div class="faq-item">
          <button class="faq-question">Is my document stored or saved? <span><i data-lucide="chevron-down"></i></span></button>
          <div class="faq-answer"><p>No. Files are processed securely in memory and are discarded immediately after analysis. Nothing is saved on our servers.</p></div>
        </div>

        <div class="faq-item">
          <button class="faq-question">Do I need to create an account? <span><i data-lucide="chevron-down"></i></span></button>
          <div class="faq-answer"><p>No account is required to use Platoury AI.</p></div>
        </div>

        <div class="faq-item">
          <button class="faq-question">Can I analyze contracts or legal documents? <span><i data-lucide="chevron-down"></i></span></button>
          <div class="faq-answer"><p>Yes, Platoury AI is equipped to handle complex jargon and can effectively summarize and highlight key clauses in legal documents.</p></div>
        </div>

        <div class="faq-item">
          <button class="faq-question">How accurate are the results? <span><i data-lucide="chevron-down"></i></span></button>
          <div class="faq-answer"><p>Results are highly accurate and powered by state-of-the-art models, but like all AI, it is recommended to review critical findings.</p></div>
        </div>
      </section>
      
      <div style="text-align: center; margin-top: 3rem; margin-bottom: 2rem;">
        <button class="btn btn-primary" onclick="window.location.hash='#analyzer'">Start Analyzing <i data-lucide="arrow-right"></i></button>
        <button class="btn btn-outline" onclick="window.location.hash='#student'">Try Student Mode <i data-lucide="graduation-cap"></i></button>
      </div>
    `;
  }
  
  bindEvents() {
    const questions = this.root.querySelectorAll('.faq-question');
    questions.forEach(q => {
      q.addEventListener('click', () => {
        const answer = q.nextElementSibling;
        
        if (answer.classList.contains('open')) {
          answer.classList.remove('open');
          q.classList.remove('active');
        } else {
          // Close others
          this.root.querySelectorAll('.faq-answer.open').forEach(a => {
            a.classList.remove('open');
            if (a.previousElementSibling) a.previousElementSibling.classList.remove('active');
          });
          
          answer.classList.add('open');
          q.classList.add('active');
        }
      });
    });
  }
}
